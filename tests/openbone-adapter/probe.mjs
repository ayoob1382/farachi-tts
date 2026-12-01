import { chromium } from "playwright";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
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
  assert.equal(await page.evaluate(()=>typeof window.setTime),"function");
  const frames=new Map();
  for(const t of [0,0.5,1.9,2,2.5,3.2,3.8]){
    await page.evaluate(t=>window.setTime(t),t);
    const shot=await page.locator("canvas").screenshot({type:"png"});
    assert.ok(shot.length>30000,"unexpectedly small/blank frame at "+t);
    frames.set(t,shot);
  }
  assert.notDeepEqual(frames.get(0.5),frames.get(1.9),"walk must change pose");
  assert.notDeepEqual(frames.get(1.9),frames.get(2.5),"walk-to-jump must change pose");
  await page.evaluate(t=>window.setTime(t),3.8);
  await page.evaluate(t=>window.setTime(t),0.5);
  const reverse=await page.locator("canvas").screenshot({type:"png"});
  assert.equal(crypto.createHash("sha256").update(reverse).digest("hex"),crypto.createHash("sha256").update(frames.get(0.5)).digest("hex"),"out-of-order absolute seeking must reproduce identical pixels");
  assert.deepEqual(errors,[],"browser errors: "+errors.join(" | "));
  console.log(JSON.stringify({passed:true,upstream:"OpenBone 0.4.13",times:[...frames.keys()],frameBytes:[...frames.values()].map(x=>x.length),outOfOrderDeterminism:true,consoleErrors:errors.length},null,2));
}finally{
  await browser.close();
  server.close();
}
