#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { chromium } from 'playwright';
import pngjs from 'pngjs';
const { PNG } = pngjs;

const [sceneArg='doorway-effect.html',timingsArg='build/timings.json']=process.argv.slice(2);
const sceneFile=path.resolve(sceneArg),sceneDir=path.dirname(sceneFile),timingsFile=path.resolve(timingsArg);
const timings=JSON.parse(fs.readFileSync(timingsFile,'utf8'));
const defs=[['scene0',0,1],['scene1',1,2],['scene2',2,3],['scene3',3,4],['scene4',4,5],['scene5',5,6],['scene6',6,7],['scene7',7,8]];
const ranges=defs.map(([id,a,b])=>({id,start:a===0?0:timings.sentences[a].start,end:b<timings.sentences.length?timings.sentences[b].start:timings.duration}));
const mime={'.html':'text/html; charset=utf-8','.json':'application/json','.js':'text/javascript','.ttf':'font/ttf','.woff2':'font/woff2'};
const server=http.createServer((req,res)=>{
 const url=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
 if(url==='/favicon.ico'){res.writeHead(204);return res.end();}
 const candidates=[path.join(path.dirname(timingsFile),url),path.join(sceneDir,url)];
 const file=candidates.find(p=>fs.existsSync(p)&&fs.statSync(p).isFile());
 if(!file){res.writeHead(404);return res.end('not found');}
 res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);
});
const diff=(a,b)=>{
 const A=PNG.sync.read(a),B=PNG.sync.read(b);let changed=0,sum=0,total=0;
 const yEnd=Math.floor(A.height*.84);
 for(let y=80;y<yEnd;y++)for(let x=0;x<A.width;x++){
  const i=(y*A.width+x)*4,d=(Math.abs(A.data[i]-B.data[i])+Math.abs(A.data[i+1]-B.data[i+1])+Math.abs(A.data[i+2]-B.data[i+2]))/3;
  sum+=d;total++;if(d>5)changed++;
 }
 return {changedPct:100*changed/total,meanAbs:sum/total};
};
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const browser=await chromium.launch({headless:true,args:['--disable-gpu']});
const report=[];
try{
 const page=await browser.newPage({viewport:{width:1920,height:1080}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await page.goto('http://127.0.0.1:'+server.address().port+'/'+path.basename(sceneFile),{waitUntil:'load'});
 await page.waitForFunction(()=>window.ready===true,null,{timeout:30000});
 for(const r of ranges){
  const duration=r.end-r.start,a=r.start+duration*.18,b=r.start+duration*.82;
  await page.evaluate(t=>window.setTime(t),a);const first=await page.screenshot({type:'png'});
  await page.evaluate(t=>window.setTime(t),b);const second=await page.screenshot({type:'png'});
  const motion=diff(first,second);
  if(motion.changedPct<.08||motion.meanAbs<.06)throw new Error(r.id+' has insufficient visible movement: '+JSON.stringify(motion));
  await page.evaluate(t=>window.setTime(t),a);const repeated=await page.screenshot({type:'png'});
  const deterministic=diff(first,repeated);
  if(deterministic.changedPct>.01||deterministic.meanAbs>.02)throw new Error(r.id+' is not deterministic when seeking: '+JSON.stringify(deterministic));
  report.push({scene:r.id,interval:[Number(a.toFixed(2)),Number(b.toFixed(2))],motion,deterministic});
 }
 if(errors.length)throw new Error('Browser errors: '+errors.join(' | '));
 console.log(JSON.stringify({passed:true,scenes:report},null,2));
}catch(e){console.error(JSON.stringify({passed:false,scenes:report,error:e.message},null,2));process.exitCode=1;}
finally{await browser.close();server.close();}
