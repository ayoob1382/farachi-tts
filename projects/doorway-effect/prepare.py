#!/usr/bin/env python3
import json,sys
from pathlib import Path
if len(sys.argv)!=3: raise SystemExit("usage: prepare.py timings.json project.json")
t=json.loads(Path(sys.argv[1]).read_text(encoding="utf-8")); s=t["sentences"]; d=t["duration"]
defs=[("hook","شروع کنجکاوی",0,1),("context","حافظه و زمینه",1,2),("example","مثال روزمره",2,3),("doorway","عبور از درگاه",3,4),("effect","اثر درگاه",4,5),("memory","حافظه پاک نمی‌شود",5,6),("adapt","سازگاری مغز",6,7),("ending","پایان",7,8)]
sc=[]
for id,title,a,b in defs:
 start=0 if a==0 else s[a]["start"]; end=s[b]["start"] if b<len(s) else d
 sc.append({"id":id,"title":title,"start":round(start,3),"end":round(end,3),"narration_ref":f"sentence-{a}","visual":"Purposeful animated scene matched to narration.","transition_in":"semantic-cut","assets":[],"skill_ids":["storyboard-direction","graphic-motion","diagram-animation","shot-composition","timing-easing"]})
p={"schema_version":"1.0","project":{"id":"doorway-effect","title":"اثر درگاه","language":"fa-IR","aspect_ratio":"16:9","fps":30},"duration_seconds":round(d,3),"narration":{"script":"scripts/doorway-effect.json","timings_file":"build/timings.json"},"selected_skills":["storyboard-direction","graphic-motion","diagram-animation","shot-composition","timing-easing","video-rendering"],"scenes":sc,"render":{"engine":"render.js","scene_file":"doorway-effect.html","output_file":"build/final.mp4","fps":30,"workers":4,"width":1920,"height":1080}}
Path(sys.argv[2]).write_text(json.dumps(p,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
print(f"Project contract: {d:.2f}s, {len(sc)} scenes")
