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
const server=http.createServer((req,res)=>{const u=decodeURIComponent((req.url||'/').split('?')[0]);const candidates=[path.join(root,u),path.join(path.dirname(scene),u)],p=candidates.find(x=>fs.existsSync(x)&&fs.statSync(x).isFile());if(!p){res.writeHead(404);res.end('not found');return;}res.writeHead(200,{'Content-Type':p.endsWith('.json')?'application/json':'text/html; charset=utf-8'});fs.createReadStream(p).pipe(res);});
let browser;
test('FARACHI eight phrase-specific visual cues, RTL captions and deterministic motion',async()=>{
 assert.equal(shotlist.scenes.length,8);
 assert.ok(shotlist.scenes.every((s,i)=>s.narration_segments.length===1&&s.narration_segments[0]===i&&s.visual_thesis&&s.motion_events.length));
 assert.equal(semanticMap.cues.length,8);
 assert.ok(semanticMap.cues.every((c,i)=>c.segment===i&&c.visual_evidence.length&&c.reject_if.length));
 assert.equal(semanticMap.automated_checks_are_not_semantic_approval,true);
 assert.match(storyboard,/## Semantic review gate/);
 assert.ok(shotlist.scenes.every((s,i)=>storyboard.includes('| '+(i+1)+' |')));
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1}),errors=[],failed=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('requestfailed',r=>failed.push(r.url()+': '+r.failure()?.errorText));
 await page.goto('http://127.0.0.1:'+server.address().port+'/scene.html');await page.waitForFunction('window.ready===true');
 const timing=await page.evaluate(async()=>await (await fetch('/timings.json')).json()),S=timing.sentences;
 assert.equal(S.length,8);
 for(let i=0;i<8;i++){assert.ok(S[i].start<S[i].end);if(i)assert.ok(S[i].start>=S[i-1].end);}
 const inspect=t=>page.evaluate(t=>{window.setTime(t);const g=id=>document.getElementById(id),r=g('caption').getBoundingClientRect();return {cue:Number(g('stage').dataset.cueIndex),caption:g('caption').textContent,captionOpacity:Number(getComputedStyle(g('caption')).opacity),direction:getComputedStyle(g('caption')).direction,box:{left:r.left,right:r.right,bottom:r.bottom},filter:Number(g('filter').getAttribute('opacity')),focus:Number(g('focusMark').getAttribute('opacity')),comparison:Number(g('comparison').getAttribute('opacity')),mapping:Number(g('mapping').getAttribute('opacity')),route:Number(g('routeA').getAttribute('stroke-dashoffset')),bar:Number(g('barA').getAttribute('height')),result:Number(g('result').getAttribute('opacity')),dots:[1,2,3].map(i=>[g('dot'+i).getAttribute('cx'),g('dot'+i).getAttribute('cy')])};},t);
 for(let i=0;i<8;i++){const s=S[i],st=await inspect((s.start+s.end)/2);assert.equal(st.cue,i,'renderer must address phrase cue '+i);assert.equal(st.caption,s.text);assert.equal(st.direction,'rtl');assert.ok(st.box.left>=76&&st.box.right<=1004&&st.box.bottom<=1810);}
 const c0=await inspect((S[0].start+S[0].end)/2),c1=await inspect(S[1].start+(S[1].end-S[1].start)*.95);
 assert.equal(c0.filter,0);assert.ok(c1.filter>.9&&c1.focus>.9);assert.notDeepEqual(c0.dots,c1.dots,'dots must physically converge on cue 2');
 assert.ok((await inspect((S[2].start+S[2].end)/2)).cue===2);
 assert.ok((await inspect(S[3].start+(S[3].end-S[3].start)*.95)).comparison>.9,'comparison evidence must appear only on cue 4');
 const c4=await inspect(S[4].start+(S[4].end-S[4].start)*.99),c5=await inspect(S[5].start+(S[5].end-S[5].start)*.8);
 assert.ok(c4.route<50);assert.ok(c5.mapping>.5,'origin/destination mapping emphasis must appear on cue 6');
 const c6=await inspect(S[6].start+(S[6].end-S[6].start)*.99),c7=await inspect(S[7].start+(S[7].end-S[7].start)*.95);
 assert.ok(c6.bar>100&&c6.result===0);assert.ok(c7.result>.9,'final check must wait for final result cue');
 const shot=async t=>{await page.evaluate(async t=>{window.setTime(t);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));},t);return PNG.sync.read(await page.screenshot({type:'png',animations:'disabled'}));};
 const a=await shot((S[4].start+S[4].end)/2),b=await shot((S[6].start+S[6].end)/2),back=await shot((S[4].start+S[4].end)/2);
 let mismatch=0,different=0;for(let i=0;i<a.data.length;i+=4){if(Math.abs(a.data[i]-back.data[i])>2||Math.abs(a.data[i+1]-back.data[i+1])>2||Math.abs(a.data[i+2]-back.data[i+2])>2)mismatch++;if(Math.abs(a.data[i]-b.data[i])>8||Math.abs(a.data[i+1]-b.data[i+1])>8||Math.abs(a.data[i+2]-b.data[i+2])>8)different++;}
 const pixels=a.width*a.height;assert.ok(mismatch/pixels<.001,'A-B-A deterministic seeking');assert.ok(different/pixels>.015,'different semantic cues must create visible pixel changes');assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);
 console.log(JSON.stringify({duration:timing.duration,phraseCues:S.length,semanticStates:'8 individually addressable cues',caption:'phrase-level TTS timing, RTL',checks:{scatterToFunnel:'PASS',cardComparison:'PASS',routeMapping:'PASS',chartThenResult:'PASS',abaDeterminism:'PASS'},pixelMismatchPercent:100*mismatch/pixels,pixelDifferencePercent:100*different/pixels,browserErrors:errors,failedRequests:failed}));
});
test.after(async()=>{if(browser)await browser.close();if(server.listening)server.close();});
