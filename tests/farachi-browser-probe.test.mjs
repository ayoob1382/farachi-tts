import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'node:http';
import { PNG } from 'pngjs';
let chromium=null;
try{chromium=(await import('playwright')).chromium;}catch{}
const repoRoot=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const pixelDiff=(a,b)=>{const A=PNG.sync.read(a).data,B=PNG.sync.read(b).data;let changed=0,total=0;for(let i=0;i<A.length;i+=4){const d=(Math.abs(A[i]-B[i])+Math.abs(A[i+1]-B[i+1])+Math.abs(A[i+2]-B[i+2]))/3;total+=d;if(d>3)changed++;}return {meanAbs:total/(A.length/4),changedPct:100*changed/(A.length/4)};};
const scenes=['tests/animation-director-60s/scene.html','tests/animation-director-minute/scene.html','tests/farachi-director-60s/scene.html'];
for(const scene of scenes){
 const file=path.join(repoRoot,scene);
 test('browser probe: deterministic frames and visible motion in '+scene,{skip:!chromium||!fs.existsSync(file)||!fs.existsSync(path.join(path.dirname(file),'timings.json'))},async()=>{
  const server=createServer((req,res)=>{const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(pathname==='/favicon.ico'){res.writeHead(204);return res.end();}const target=path.resolve(repoRoot,'.'+pathname);if(target!==repoRoot&&!target.startsWith(repoRoot+path.sep)){res.writeHead(403);return res.end();}fs.readFile(target,(err,data)=>{if(err){res.writeHead(404);return res.end();}res.setHeader('Content-Type',target.endsWith('.html')?'text/html':target.endsWith('.json')?'application/json':'application/octet-stream');res.end(data);});});await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const port=server.address().port;
  const browser=await chromium.launch({headless:true,args:['--disable-gpu']});
  try{
   const page=await browser.newPage({viewport:{width:1920,height:1080}});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
   await page.goto('http://127.0.0.1:'+port+'/'+scene,{waitUntil:'load'});
   await page.waitForFunction(()=>window.ready===true,null,{timeout:15000});
   assert.equal(await page.evaluate(()=>typeof window.setTime),'function','setTime(t) is required');
   const captures=new Map(),artifactDir=path.join(repoRoot,'qa-artifacts');fs.mkdirSync(artifactDir,{recursive:true});const sceneSlug=scene.replace(/\\/scene\\.html$/,'').replaceAll('/','-');
   for(const t of [0,8,24,40,58]){await page.evaluate(t=>window.setTime(t),t);const shot=await page.screenshot({type:'png'});captures.set(t,shot);fs.writeFileSync(path.join(artifactDir,sceneSlug+'-t'+String(t).padStart(2,'0')+'.png'),shot);}
   assert.ok(captures.get(8).length>10000,'8-second capture appears blank or too small');
   const motion=pixelDiff(captures.get(8),captures.get(40));assert.ok(motion.changedPct>0.5&&motion.meanAbs>0.1,'scene should visibly change over time, not be a static slide: '+JSON.stringify(motion));assert.ok(captures.get(40).length>10000,'40-second capture appears blank or too small');
   await page.evaluate(t=>window.setTime(t),58);
   await page.evaluate(t=>window.setTime(t),8);
   const reverseCapture=await page.screenshot({type:'png'});
   const repeat=pixelDiff(reverseCapture,captures.get(8));assert.ok(repeat.changedPct<0.05&&repeat.meanAbs<0.1,'frame pixels differ when seeking out of order: '+JSON.stringify(repeat));console.log('pixel motion='+JSON.stringify(motion)+' repeat='+JSON.stringify(repeat));
   assert.deepEqual(errors,[],'browser errors: '+errors.join(' | '));
  }finally{await browser.close();server.close();}
 });
}
