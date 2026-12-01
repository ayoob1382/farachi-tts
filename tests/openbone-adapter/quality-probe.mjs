import { chromium } from "playwright";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here=path.dirname(fileURLToPath(import.meta.url));
const mime={".html":"text/html; charset=utf-8",".js":"text/javascript",".json":"application/json",".png":"image/png",".jpg":"image/jpeg",".md":"text/markdown"};
const server=createServer((req,res)=>{
  const pathname=decodeURIComponent(new URL(req.url,"http://127.0.0.1").pathname);
  const target=path.resolve(here,"."+pathname);
  if(!target.startsWith(here+path.sep)){res.writeHead(403);return res.end();}
  fs.readFile(target,(err,data)=>{
    if(err){res.writeHead(404);return res.end("not found");}
    res.writeHead(200,{"content-type":mime[path.extname(target)]||"application/octet-stream"});
    res.end(data);
  });
});
await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
const browser=await chromium.launch({headless:true,args:["--disable-gpu"]});
try{
  const page=await browser.newPage({viewport:{width:1920,height:1080}});
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});
  await page.goto("http://127.0.0.1:"+server.address().port+"/scene.html",{waitUntil:"load"});
  await page.waitForFunction(()=>window.ready===true,{timeout:30000});
  const metrics=await page.evaluate(()=>{
    const canvas=document.querySelector("canvas"),ctx=canvas.getContext("2d");
    const crop={x:600,y:200,w:600,h:800};
    function dataAt(t){window.setTime(t);return ctx.getImageData(crop.x,crop.y,crop.w,crop.h).data;}
    function hashAt(t){window.setTime(t);return canvas.toDataURL("image/png");}
    function diff(a,b){
      const A=dataAt(a),B=dataAt(b);let total=0,changed=0;
      for(let i=0;i<A.length;i+=4){const d=(Math.abs(A[i]-B[i])+Math.abs(A[i+1]-B[i+1])+Math.abs(A[i+2]-B[i+2]))/3;total+=d;if(d>10)changed++;}
      return {meanAbs:total/(A.length/4),changedPct:100*changed/(A.length/4)};
    }
    const walkLoopExact=hashAt(0)===hashAt(1);
    const idleLoopExact=hashAt(3.1)===hashAt(5.1);
    const walkMotion=diff(.1,.55);
    const jumpMotion=diff(2.12,2.82);
    const idleMotion=diff(3.12,3.82);
    const jumpIdleBoundary=diff(3.099,3.1);
    const jumpLandingApproach=diff(3.033,3.066);
    const walkJumpBoundary=diff(1.966,2.0);\n    const blendStartMotion=diff(1.9,1.933);\n    const blendEndMotion=diff(2.133,2.15);\n    const blendExpected=hashAt(2.0);hashAt(.4);hashAt(3.9);\n    const blendDeterministic=hashAt(2.0)===blendExpected;
    // Verify seek is independent of the order in which earlier timestamps were requested.
    const expected=hashAt(2.42);hashAt(.7);hashAt(3.8);hashAt(1.2);
    const seekDeterministic=hashAt(2.42)===expected;
    const invalidTimeRejected=[-1,NaN,Infinity].every(t=>{try{window.setTime(t);return false;}catch{return true;}});
    return {walkLoopExact,idleLoopExact,walkMotion,jumpMotion,idleMotion,jumpIdleBoundary,jumpLandingApproach,walkJumpBoundary,blendStartMotion,blendEndMotion,blendDeterministic,seekDeterministic,invalidTimeRejected};
  });
  console.error('OpenBone extended quality metrics:',JSON.stringify(metrics));\n  assert.equal(metrics.walkLoopExact,true,"walk animation should loop exactly at 1-second period");
  assert.equal(metrics.idleLoopExact,true,"idle animation should loop exactly at 2-second period");
  assert.ok(metrics.walkMotion.meanAbs>1&&metrics.walkMotion.changedPct>2,"walk cycle lacks sufficient frame variation");
  assert.ok(metrics.jumpMotion.meanAbs>1&&metrics.jumpMotion.changedPct>2,"jump animation lacks sufficient frame variation");
  assert.ok(metrics.idleMotion.meanAbs>0.1&&metrics.idleMotion.changedPct>0.1,"idle should contain at least subtle motion");\n  assert.ok(metrics.walkJumpBoundary.meanAbs<11.3&&metrics.walkJumpBoundary.changedPct<16.4,"walk-to-jump transition did not improve versus the abrupt-cut baseline (meanAbs 11.51, changedPct 16.73): "+JSON.stringify(metrics.walkJumpBoundary));\n  assert.ok(metrics.blendStartMotion.meanAbs>0.1&&metrics.blendEndMotion.meanAbs>0.1,"blend window has no visible changes");\n  assert.equal(metrics.blendDeterministic,true,"crossfade sampling is not deterministic");
  assert.ok(metrics.jumpIdleBoundary.meanAbs<metrics.jumpLandingApproach.meanAbs*1.1,"jump-to-idle seam spikes relative to the preceding landing motion: "+JSON.stringify({seam:metrics.jumpIdleBoundary,landing:metrics.jumpLandingApproach}));
  assert.equal(metrics.seekDeterministic,true,"seek order changed pixels at the same timestamp");
  assert.equal(metrics.invalidTimeRejected,true,"scene should reject negative/NaN/infinite time");
  assert.deepEqual(errors,[],"browser errors: "+errors.join(" | "));
  console.log(JSON.stringify({passed:true,upstream:"OpenBone 0.4.13",checks:metrics,reviewWarnings:[],consoleErrors:errors.length},null,2));
}finally{await browser.close();server.close();}
