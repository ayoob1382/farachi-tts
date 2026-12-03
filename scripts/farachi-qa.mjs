#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
const BLOCKING = [
 ['RANDOM_UNSEEDED', /\bMath\.random\s*\(/g, 'Use seeded randomness or fixed values.'],
 ['CLOCK_DEPENDENCY', /\b(?:Date\.now\s*\(|new\s+Date\s*\()/g, 'Use the absolute timeline time passed to setTime(t).'],
 ['TIMER_LOOP', /\b(?:setInterval|setTimeout|requestAnimationFrame)\s*\(/g, 'Avoid autonomous timers; derive animation from setTime(t).'],
 ['CSS_MOTION', /(?:\btransition\s*:\s*[^;{}]+|@keyframes\s+[\w-]+)/g, 'Avoid CSS-driven motion; use a seekable timeline.']
];
const ASSETS = /(?:src|href)\s*=\s*["']([^"']+)["']|url\(\s*["']?([^"')]+)["']?\s*\)/gi;
export function auditScene(scenePath,projectRoot=path.dirname(path.resolve(scenePath))){
 const absolute=path.resolve(scenePath),root=path.resolve(projectRoot),r={scene:absolute,checks:[],errors:[],warnings:[]};
 if(!fs.existsSync(absolute)||!fs.statSync(absolute).isFile()){r.errors.push({code:'SCENE_MISSING',message:'Scene file missing.'});return r;}
 const s=fs.readFileSync(absolute,'utf8');
 if(!/<html\b|<!doctype\s+html/i.test(s))r.errors.push({code:'HTML_INVALID',message:'File is not recognizable HTML.'});
 if(!/\bwindow\.ready\s*=/.test(s))r.errors.push({code:'READY_CONTRACT',message:'Scene must expose window.ready.'});
 if(!/\bwindow\.setTime\s*=|\bfunction\s+setTime\s*\(/.test(s))r.errors.push({code:'TIME_CONTRACT',message:'Scene must expose setTime(t).'});
 if(/[\u0600-\u06FF]/.test(s)){if(!/(?:dir=['"]rtl['"]|direction\s*:\s*rtl)/i.test(s))r.warnings.push({code:'PERSIAN_RTL_MISSING',message:'Persian text detected but RTL direction is not explicit.'});if(!/font-family\s*:/i.test(s))r.warnings.push({code:'PERSIAN_FONT_UNSPECIFIED',message:'Persian text detected but CSS font-family is not specified.'});}
 for(const [code,re,message] of BLOCKING){re.lastIndex=0;if(re.test(s))r.errors.push({code,message});}
 const refs=new Set();let m;ASSETS.lastIndex=0;
 while((m=ASSETS.exec(s))){const raw=(m[1]||m[2]||'').trim();if(!raw||raw.startsWith('#')||/^(?:data:|blob:)/i.test(raw))continue;if(/^(?:\/\/|https?:\/\/)/i.test(raw)){r.warnings.push({code:'EXTERNAL_ASSET',message:'External asset may not be available during render: '+raw});continue;}refs.add(raw);}
 for(const raw of refs){const clean=raw.split(/[?#]/,1)[0],candidate=clean.startsWith('/')?path.resolve(root,'.'+clean):path.resolve(path.dirname(absolute),clean);if(candidate!==root&&!candidate.startsWith(root+path.sep))r.errors.push({code:'ASSET_PATH_ESCAPE',message:'Asset path escapes project: '+raw});else if(!fs.existsSync(candidate))r.errors.push({code:'ASSET_MISSING',message:'Missing local asset: '+raw});else if(!fs.statSync(candidate).isFile()||fs.statSync(candidate).size===0)r.errors.push({code:'ASSET_INVALID',message:'Empty or invalid asset: '+raw});}
 r.checks=[{name:'scene contract',passed:!r.errors.some(e=>['HTML_INVALID','READY_CONTRACT','TIME_CONTRACT'].includes(e.code))},{name:'determinism static scan',passed:!r.errors.some(e=>BLOCKING.some(p=>p[0]===e.code))},{name:'local assets',passed:!r.errors.some(e=>e.code.startsWith('ASSET_'))}];return r;
}
export function inspectVideo(file,expected={}){
 const r={file:path.resolve(file),errors:[],warnings:[],streams:null};if(!fs.existsSync(file)||!fs.statSync(file).isFile()||fs.statSync(file).size===0){r.errors.push({code:'OUTPUT_MISSING_OR_EMPTY',message:'Output file missing or empty.'});return r;}
 const p=spawnSync('ffprobe',['-v','error','-show_format','-show_streams','-of','json',file],{encoding:'utf8'});if(p.error||p.status!==0){r.errors.push({code:'FFPROBE_FAILED',message:p.error?.message||p.stderr||'ffprobe failed'});return r;}
 let d;try{d=JSON.parse(p.stdout);}catch{r.errors.push({code:'FFPROBE_JSON',message:'ffprobe returned invalid JSON'});return r;}
 const v=d.streams?.find(s=>s.codec_type==='video'),a=d.streams?.find(s=>s.codec_type==='audio');if(!v)r.errors.push({code:'NO_VIDEO_STREAM',message:'No video stream found.'});if(expected.requireAudio&&!a)r.errors.push({code:'NO_AUDIO_STREAM',message:'Audio stream required but absent.'});
 const dur=Number(d.format?.duration||v?.duration||0),vd=Number(v?.duration||dur),ad=Number(a?.duration||dur);if(v&&a&&Math.abs(vd-ad)>(expected.streamDurationTolerance??.25))r.errors.push({code:'AUDIO_VIDEO_DURATION_MISMATCH',message:'Video stream '+vd.toFixed(3)+'s and audio stream '+ad.toFixed(3)+'s differ.'});if(expected.duration!=null&&Math.abs(dur-expected.duration)>(expected.durationTolerance??.25))r.errors.push({code:'DURATION_MISMATCH',message:'Expected '+expected.duration+'s, got '+dur.toFixed(3)+'s'});if(expected.width&&v?.width!==expected.width)r.errors.push({code:'WIDTH_MISMATCH',message:'Expected width '+expected.width+', got '+v?.width});if(expected.height&&v?.height!==expected.height)r.errors.push({code:'HEIGHT_MISMATCH',message:'Expected height '+expected.height+', got '+v?.height});
 if(expected.fps&&v){const [n,b]=(v.avg_frame_rate||v.r_frame_rate||'0/1').split('/').map(Number),fps=n/(b||1);if(Math.abs(fps-expected.fps)>.5)r.errors.push({code:'FPS_MISMATCH',message:'Expected '+expected.fps+', got '+fps});}
 r.streams={duration:dur,video:v&&{codec:v.codec_name,width:v.width,height:v.height,fps:v.avg_frame_rate},audio:a&&{codec:a.codec_name,channels:a.channels,sample_rate:a.sample_rate}};return r;
}
export function makeContactSheet(videoFile,imageFile,options={}){
 const report={input:path.resolve(videoFile),output:path.resolve(imageFile),errors:[],warnings:[]};
 if(!fs.existsSync(videoFile)||!fs.statSync(videoFile).isFile()||fs.statSync(videoFile).size===0){report.errors.push({code:'VIDEO_MISSING',message:'Video file missing or empty.'});return report;}
 const probe=spawnSync('ffprobe',['-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',videoFile],{encoding:'utf8'});
 const duration=Number(probe.stdout?.trim());if(probe.error||probe.status!==0||!Number.isFinite(duration)||duration<=0){report.errors.push({code:'DURATION_PROBE_FAILED',message:'Could not determine valid video duration.'});return report;}
 const samples=Math.max(1,Math.min(48,Math.floor(options.samples||12))),cols=Math.max(1,Math.min(samples,Math.floor(options.cols||4))),rows=Math.ceil(samples/cols),fps=samples/duration;
 const vf='fps='+fps.toFixed(8)+',scale='+(options.width||480)+':-1,tile='+cols+'x'+rows+':padding=8:margin=8';
 const result=spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-i',videoFile,'-vf',vf,'-frames:v','1','-q:v','3',imageFile],{encoding:'utf8'});
 if(result.error||result.status!==0||!fs.existsSync(imageFile)||fs.statSync(imageFile).size===0){report.errors.push({code:'CONTACT_SHEET_FAILED',message:result.error?.message||result.stderr||'ffmpeg did not produce the contact sheet.'});return report;}
 report.samples=samples;report.grid=cols+'x'+rows;report.duration=duration;report.sizeBytes=fs.statSync(imageFile).size;return report;
}
export function analyzeVisualSignals(videoFile,options={}){
 const report={input:path.resolve(videoFile),errors:[],warnings:[],signals:[]};
 if(!fs.existsSync(videoFile)||!fs.statSync(videoFile).isFile()||fs.statSync(videoFile).size===0){report.errors.push({code:'VIDEO_MISSING',message:'Video file missing or empty.'});return report;}
 const freezeSeconds=options.freezeSeconds||1.25,blackSeconds=options.blackSeconds||.75;
 const scan=spawnSync('ffmpeg',['-hide_banner','-loglevel','info','-i',videoFile,'-vf','freezedetect=n=-50dB:d='+freezeSeconds+',blackdetect=d='+blackSeconds+':pix_th=0.05','-an','-f','null','-'],{encoding:'utf8'});
 if(scan.error||scan.status!==0){report.errors.push({code:'VISUAL_SCAN_FAILED',message:scan.error?.message||scan.stderr||'ffmpeg visual scan failed'});return report;}
 const log=scan.stderr||'';
 const durationProbe=spawnSync('ffprobe',['-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',videoFile],{encoding:'utf8'});
 const videoDuration=Number(durationProbe.stdout?.trim());if(durationProbe.error||durationProbe.status!==0||!Number.isFinite(videoDuration)||videoDuration<=0){report.errors.push({code:'DURATION_PROBE_FAILED',message:'Could not determine valid video duration.'});return report;}
 const freezeStarts=[...log.matchAll(/freeze_start:\s*([0-9.]+)/g)].map(m=>Number(m[1]));
 const freezeEnds=[...log.matchAll(/freeze_end:\s*([0-9.]+)/g)].map(m=>Number(m[1]));
 for(let i=0;i<freezeStarts.length;i++){const start=freezeStarts[i],end=freezeEnds[i]??videoDuration,duration=Math.max(0,end-start);report.signals.push({type:'freeze',start,end,duration,level:'warning'});}
 for(const m of log.matchAll(/black_start:\s*([0-9.]+)\s+black_end:\s*([0-9.]+)\s+black_duration:\s*([0-9.]+)/g)){const dur=Number(m[3]);if(dur>=blackSeconds)report.signals.push({type:'black',start:Number(m[1]),end:Number(m[2]),duration:dur,level:'warning'});}
 report.duration=videoDuration;report.freezeTotal=report.signals.filter(x=>x.type==='freeze').reduce((sum,x)=>sum+x.duration,0);report.freezeRatio=Math.min(1,report.freezeTotal/report.duration);report.freezePercent=Math.round(report.freezeRatio*1000)/10;
 for(const sig of report.signals)report.warnings.push({code:sig.type==='black'?'PROLONGED_BLACK':'PROLONGED_FREEZE',message:sig.type==='black'?'Prolonged black segment '+sig.start.toFixed(2)+'–'+sig.end.toFixed(2)+'s ('+sig.duration.toFixed(2)+'s).':'Freeze '+sig.start.toFixed(2)+'–'+sig.end.toFixed(2)+'s ('+sig.duration.toFixed(2)+'s); review whether intentional.'});
 if(report.freezeRatio>(options.maxFreezeRatio??.25)){const message=report.freezePercent+'% of the video is detected as frozen (threshold '+((options.maxFreezeRatio??.25)*100).toFixed(1)+'%).';report.errors.push({code:'MOTION_LOW',message});}
 return report;
}
function cli(args){const o={};for(let i=0;i<args.length;i++){const k=args[i];if(['--scene','--root','--output','--duration','--fps','--width','--height','--contact-sheet','--samples','--cols','--max-freeze-ratio'].includes(k)){const key=k==='--contact-sheet'?'contactSheet':k==='--max-freeze-ratio'?'maxFreezeRatio':k.slice(2);o[key]=args[++i];}else if(k==='--require-audio')o.requireAudio=true;else if(k==='--visual-scan')o.visualScan=true;}return o;}
if(process.argv[1]&&path.resolve(process.argv[1])===path.resolve(new URL(import.meta.url).pathname)){const o=cli(process.argv.slice(2));if(!o.scene&&!o.output){console.error('Usage: node scripts/farachi-qa.mjs --scene scene.html [--root DIR] [--output video.mp4] [--duration S --fps N --width PX --height PX --require-audio]');process.exit(2);}const reports=[];if(o.scene)reports.push(auditScene(o.scene,o.root||path.dirname(path.resolve(o.scene))));if(o.output)reports.push(inspectVideo(o.output,{duration:o.duration?Number(o.duration):undefined,fps:o.fps?Number(o.fps):undefined,width:o.width?Number(o.width):undefined,height:o.height?Number(o.height):undefined,requireAudio:o.requireAudio}));if(o.visualScan){if(!o.output){reports.push({errors:[{code:'VISUAL_SCAN_INPUT_REQUIRED',message:'--visual-scan requires --output video file.'}]});}else reports.push(analyzeVisualSignals(o.output,{maxFreezeRatio:o.maxFreezeRatio?Number(o.maxFreezeRatio):undefined}));}if(o.contactSheet){if(!o.output){reports.push({errors:[{code:'CONTACT_SHEET_INPUT_REQUIRED',message:'--contact-sheet requires --output video file.'}]});}else reports.push(makeContactSheet(o.output,o.contactSheet,{samples:o.samples,cols:o.cols,width:o.width}));}console.log(JSON.stringify({passed:reports.every(x=>!x.errors.length),reports},null,2));if(reports.some(x=>x.errors.length))process.exit(1);}
