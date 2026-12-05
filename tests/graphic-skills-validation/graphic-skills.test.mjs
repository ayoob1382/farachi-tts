import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { chromium } from 'playwright';
import { PNG } from 'pngjs';

const root=path.resolve('build');
const scene=path.resolve('tests/graphic-skills-validation/scene.html');
const server=http.createServer((req,res)=>{
 const u=decodeURIComponent((req.url||'/').split('?')[0]);
 const candidates=[path.join(root,u),path.join(path.dirname(scene),u)];
 const file=candidates.find(p=>fs.existsSync(p)&&fs.statSync(p).isFile());
 if(!file){res.writeHead(404);res.end('not found');return;}
 res.writeHead(200,{'Content-Type':file.endsWith('.json')?'application/json':'text/html; charset=utf-8'});
 fs.createReadStream(file).pipe(res);
});
let browser;
test('four graphic skills: semantic stages, deterministic seek, and visible motion',async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:'+server.address().port+'/scene.html');
 await page.waitForFunction('window.ready===true');
 const duration=await page.evaluate(async()=> (await (await fetch('/timings.json')).json()).duration);
 const shot=async t=>{
  await page.evaluate(async t=>{window.setTime(t);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));},t);
  return page.screenshot({type:'png',animations:'disabled'});
 };
 const inspect=async t=>page.evaluate(t=>{
  window.setTime(t);
  const g=id=>document.getElementById(id);
  const a=id=>g(id).getAttribute('opacity');
  return {director:a('director'),flat:a('flat'),lineart:a('lineart'),motion:a('motion'),
   routeA:g('routeA').getAttribute('stroke-dashoffset'),nodeA:g('nodeA').getAttribute('opacity'),barA:g('barA').getAttribute('height'),
   result:a('result'),caption:g('caption').textContent};
 },t);
 const q=duration/4;
 const p0=await inspect(q*.5),p1=await inspect(q*1.5),p2=await inspect(q*2.5),p2end=await inspect(q*2.99),p3=await inspect(q*3.99);
 assert.ok(Number(p0.director)>.9,'Art Director scene should be active in beat 1');
 assert.ok(Number(p1.flat)>.9,'Flat visual language scene should be active in beat 2');
 assert.ok(Number(p2.lineart)>.9,'Line Art scene should be active in beat 3');
 assert.ok(Number(p3.motion)>.9,'Graphic Motion scene should be active in beat 4');
 assert.ok(Number(p2.routeA)<1200,'Line art route must progressively draw');
 assert.ok(Number(p2.nodeA)<.1,'Line art endpoint should not appear before its path is nearly complete');
 assert.ok(Number(p2end.nodeA)>.9,'Line art endpoint should appear after its path is drawn');
 assert.ok(Number(p3.barA)>100,'Graphic motion bars must visibly grow');
 assert.ok(Number(p3.result)>.8,'Final graphic resolution must appear');
 const a=await shot(q*2.5),b=await shot(q*3.5),back=await shot(q*2.5),finalFrame=await shot(q*3.99);
 const A=PNG.sync.read(a),B=PNG.sync.read(b),R=PNG.sync.read(back),F=PNG.sync.read(finalFrame);
 assert.equal(A.width,1080);assert.equal(A.height,1920);
 let mismatch=0,different=0;
 for(let i=0;i<A.data.length;i+=4){
  if(Math.abs(A.data[i]-R.data[i])>2||Math.abs(A.data[i+1]-R.data[i+1])>2||Math.abs(A.data[i+2]-R.data[i+2])>2)mismatch++;
  if(Math.abs(A.data[i]-B.data[i])>8||Math.abs(A.data[i+1]-B.data[i+1])>8||Math.abs(A.data[i+2]-B.data[i+2])>8)different++;
 }
 let visibleBarPixels=0;for(let y=900;y<1010;y++)for(let x=300;x<410;x++){const i=(y*F.width+x)*4;if(F.data[i]<100&&F.data[i+1]>110&&F.data[i+2]>90)visibleBarPixels++;}
 const pixels=A.width*A.height;
 assert.ok(mismatch/pixels<.001,'A-B-A seek must reproduce identical pixels');
 assert.ok(different/pixels>.015,'different beats must produce a visibly different frame');
 assert.ok(visibleBarPixels>500,'at least one rendered chart bar must be visibly present, not merely have a nonzero DOM size');
 assert.deepEqual(errors,[],'browser console/runtime errors must be absent');
 console.log(JSON.stringify({duration,stages:{artDirector:'PASS',flatVisualLanguage:'PASS',lineArt:'PASS',graphicMotion:'PASS'},lineDrawOffset:p2.routeA,barAHeight:p3.barA,visibleBarPixels,abaMismatchPercent:100*mismatch/pixels,visualDifferencePercent:100*different/pixels,browserErrors:errors}));
});
test.after(async()=>{if(browser)await browser.close();if(server.listening)server.close();});