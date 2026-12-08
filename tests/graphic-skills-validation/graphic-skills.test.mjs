import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { chromium } from 'playwright';
import { PNG } from 'pngjs';
const root=path.resolve('build'),scene=path.resolve('tests/graphic-skills-validation/scene.html');
const shotlist=JSON.parse(fs.readFileSync('tests/graphic-skills-validation/shotlist.json','utf8'));
const semanticMap=JSON.parse(fs.readFileSync('tests/graphic-skills-validation/semantic-visual-map.json','utf8'));
const storyboard=fs.readFileSync('tests/graphic-skills-validation/storyboard.md','utf8');
const server=http.createServer((req,res)=>{const u=decodeURIComponent((req.url||'/').split('?')[0]);const candidates=[path.join(root,u),path.join(path.dirname(scene),u)];const file=candidates.find(p=>fs.existsSync(p)&&fs.statSync(p).isFile());if(!file){res.writeHead(404);res.end('not found');return;}res.writeHead(200,{'Content-Type':file.endsWith('.json')?'application/json':'text/html; charset=utf-8'});fs.createReadStream(file).pipe(res);});
let browser;
test('FARACHI storyboard, voice-sync, composition, diagram, infographic and deterministic motion contract',async()=>{
 assert.equal(shotlist.scenes.length,8,'storyboard must define one visual cue per spoken phrase');
 assert.ok(shotlist.scenes.every((s,i)=>s.narration_segments.length===1&&s.narration_segments[0]===i&&s.scene_id&&s.visual_thesis&&s.motion_events.length>=1),'each phrase must have its own explicit visual cue and purposeful motion');
 assert.equal(semanticMap.cues.length,8,'semantic map must audit every narration phrase independently');
 assert.ok(semanticMap.cues.every((c,i)=>c.segment===i&&c.visual_evidence.length>0&&c.reject_if.length>0),'every phrase must define positive visual evidence and explicit rejection criteria');
 assert.equal(semanticMap.automated_checks_are_not_semantic_approval,true,'CI must not misrepresent structural checks as semantic approval');
 assert.equal(semanticMap.review_status,'REQUIRES_RENDER_REVIEW','semantic review status must remain explicit until actual frame review');
 assert.ok(shotlist.scenes.every((s,i)=>storyboard.includes(`| ${i+1} |`)),'human-readable storyboard must contain all eight phrase cues');
 assert.match(storyboard,/## Semantic review gate/,'storyboard must require human semantic review');
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1}),errors=[],failed=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('requestfailed',r=>failed.push(r.url()+': '+r.failure()?.errorText));
 await page.goto('http://127.0.0.1:'+server.address().port+'/scene.html');await page.waitForFunction('window.ready===true');
 const timing=await page.evaluate(async()=>await (await fetch('/timings.json')).json()),S=timing.sentences;
 assert.equal(S.length,8,'fixture must contain eight phrase-level audio segments');
 for(let i=0;i<S.length;i++){assert.ok(S[i].start<S[i].end);if(i)assert.ok(S[i].start>=S[i-1].end,'caption cues must not overlap');}
 const groups=[S.slice(0,2),S.slice(2,4),S.slice(4,6),S.slice(6,8)],bounds=groups.map(g=>({start:g[0].start,end:g[g.length-1].end}));
 const inspect=t=>page.evaluate(t=>{window.setTime(t);const g=id=>document.getElementById(id),a=id=>g(id).getAttribute('opacity');const r=g('caption').getBoundingClientRect();return {director:a('director'),flat:a('flat'),lineart:a('lineart'),motion:a('motion'),routeA:Number(g('routeA').getAttribute('stroke-dashoffset')),nodeA:Number(g('nodeA').getAttribute('opacity')),barA:Number(g('barA').getAttribute('height')),result:Number(g('result').getAttribute('opacity')),caption:g('caption').textContent,captionOpacity:Number(getComputedStyle(g('caption')).opacity),direction:getComputedStyle(g('caption')).direction,captionBox:{left:r.left,right:r.right,top:r.top,bottom:r.bottom}};},t);
 const stages=['director','flat','lineart','motion'];
 for(let i=0;i<4;i++){const cue=S[i*2+1];const state=await inspect((cue.start+cue.end)/2);assert.ok(Number(state[stages[i]])>.9,'visual stage '+(i+1));assert.equal(state.caption,S[i*2+1].text,'only current phrase caption is shown');assert.equal(state.direction,'rtl');assert.ok(state.captionBox.left>=76&&state.captionBox.right<=1004);assert.ok(state.captionBox.bottom<=1810);}
 assert.equal((await inspect((S[0].start+S[0].end)/2)).caption,S[0].text);
 assert.equal((await inspect((S[1].start+S[1].end)/2)).caption,S[1].text);
 assert.equal((await inspect((S[0].end+S[1].start)/2)).caption,'','caption clears during pause');
 const routeProgress=[.25,.5,.75].map(p=>bounds[2].start+(bounds[2].end-bounds[2].start)*p);
 const routeOffsets=await Promise.all(routeProgress.map(async time=>(await inspect(time)).routeA));
 assert.ok(routeOffsets[0]>routeOffsets[1]&&routeOffsets[1]>routeOffsets[2],'easing progress must be monotonic through the connector draw');
 assert.ok(Math.abs(routeOffsets[1]-600)<2,'smoothstep easing should be at 50% progress at the beat midpoint');
 const lm=await inspect(bounds[2].start+(bounds[2].end-bounds[2].start)*.5),le=await inspect(bounds[2].start+(bounds[2].end-bounds[2].start)*.99);
 assert.ok(lm.routeA<1200);assert.ok(lm.nodeA<.1);assert.ok(le.nodeA>.9);
 const finalTime=bounds[3].start+(bounds[3].end-bounds[3].start)*.99,finalState=await inspect(finalTime);
 assert.ok(finalState.barA>100);assert.ok(finalState.result>.8);
 const shot=async t=>{await page.evaluate(async t=>{window.setTime(t);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));},t);return PNG.sync.read(await page.screenshot({type:'png',animations:'disabled'}));};
 const a=await shot((bounds[2].start+bounds[2].end)/2),b=await shot((bounds[3].start+bounds[3].end)/2),back=await shot((bounds[2].start+bounds[2].end)/2);
 assert.equal(a.width,1080);assert.equal(a.height,1920);let mismatch=0,different=0,visibleBarPixels=0;
 for(let i=0;i<a.data.length;i+=4){if(Math.abs(a.data[i]-back.data[i])>2||Math.abs(a.data[i+1]-back.data[i+1])>2||Math.abs(a.data[i+2]-back.data[i+2])>2)mismatch++;if(Math.abs(a.data[i]-b.data[i])>8||Math.abs(a.data[i+1]-b.data[i+1])>8||Math.abs(a.data[i+2]-b.data[i+2])>8)different++;}
 for(let y=890;y<1010;y++)for(let x=300;x<420;x++){const i=(y*b.width+x)*4;if(b.data[i]<100&&b.data[i+1]>110&&b.data[i+2]>90)visibleBarPixels++;}
 const pixels=a.width*a.height;assert.ok(mismatch/pixels<.001,'A-B-A deterministic seeking');assert.ok(different/pixels>.015,'different beats create visible pixel changes');assert.ok(visibleBarPixels>500,'bars are visible in rendered pixels');assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);
 console.log(JSON.stringify({duration:timing.duration,captionCueCount:S.length,captionCueGranularity:'phrase/segment-level exact TTS boundaries; not forced word alignment',stages:{storyboard:'PASS (storyboard.md + shotlist.json)',shotComposition:'PASS',flatVisualLanguage:'PASS',lineArt:'PASS',diagramAnimation:'PASS',animatedInfographics:'PASS',kineticTypography:'PARTIAL (RTL phrase captions; animated headline treatments not separately rendered)',timingEasing:'PASS (absolute-time deterministic)',voiceMotionSync:'PASS at phrase-segment boundaries'},visibleBarPixels,abaMismatchPercent:100*mismatch/pixels,visualDifferencePercent:100*different/pixels,browserErrors:errors,failedRequests:failed}));
});
test.after(async()=>{if(browser)await browser.close();if(server.listening)server.close();});
