#!/usr/bin/env python3
import json, os, subprocess

with open("build/timings.json", encoding="utf-8") as f:
    data=json.load(f)
sentences=data["sentences"]
duration=float(data["duration"])
os.makedirs("out", exist_ok=True)

def stamp(t):
    ms=round(t*1000)
    h,ms=divmod(ms,3600000); m,ms=divmod(ms,60000); s,ms=divmod(ms,1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"

with open("captions.srt","w",encoding="utf-8") as f:
    for i,s in enumerate(sentences,1):
        f.write(f"{i}\n{stamp(s['start'])} --> {stamp(s['end'])}\n{s['text']}\n\n")

starts=[0.0]+[float(s["start"]) for s in sentences[1:]]
ends=[float(s["start"]) for s in sentences[1:]]+[duration]
durations=[max(.25,e-st)+(0 if i==0 else .45) for i,(st,e) in enumerate(zip(starts,ends))]
scene_data=[
 ("۱ · تبخیر","گرما، آبِ مایع را به بخار تبدیل می‌کند","sun","تبخیر"),
 ("۲ · میعان","بخار در ارتفاع سرد می‌شود و قطره می‌سازد","cloud","میعان"),
 ("۳ · بارش","قطره‌ها به شکل باران به زمین برمی‌گردند","rain","بارش"),
 ("۴ · جمع‌آوری","آب جاری می‌شود و دوباره جمع می‌شود","river","جمع‌آوری")
]
sections=[]
for i,((eyebrow,title,kind,label),d) in enumerate(zip(scene_data,durations)):
    trans=' data-transition="wipe-left 0.45"' if i else ''
    sections.append(f'<section class="scene {kind}" data-duration="{d:.3f}"{trans}><div class="eyebrow">{eyebrow}</div><h1>{title}</h1><div class="art"><div class="sun"></div><div class="cloud"><i></i><i></i><i></i></div><div class="water"></div><div class="vapour v1"></div><div class="vapour v2"></div><div class="vapour v3"></div><div class="drops"></div><svg viewBox="0 0 900 600"><path class="path" d="M70 90 C230 30 280 300 440 250 S650 130 830 430"/></svg></div><div class="label">{label}</div></section>')

html='''<!doctype html>
<html lang="fa" dir="rtl" data-width="1080" data-height="1920" data-fps="30" data-background="#071521">
<head><meta charset="utf-8"><style>
@font-face{font-family:Vazirmatn;src:url('./Vazirmatn-VF.ttf')}*{box-sizing:border-box}
html,body{margin:0;width:1080px;height:1920px;overflow:hidden;background:#071521;color:#f5f8fc;font-family:Vazirmatn,sans-serif}
.scene{position:relative;width:1080px;height:1920px;overflow:hidden;background:radial-gradient(ellipse at 50% 42%,#173b50,#071521 70%)}
 .eyebrow{position:absolute;top:125px;right:75px;font-size:36px;color:#fff;background:#071521;border:2px solid #477184;border-radius:16px;padding:12px 24px}
h1{position:absolute;top:235px;right:75px;left:75px;font-size:64px;line-height:1.4;font-weight:900;text-align:right;text-wrap:balance}
.art{position:absolute;inset:570px 70px 420px}
.sun{position:absolute;top:0;right:160px;width:210px;height:210px;border-radius:50%;background:#ffc96b;box-shadow:0 0 0 28px #ffc96b22,0 0 100px #ffc96b66}
.water{position:absolute;bottom:40px;left:-80px;right:-80px;height:300px;border-radius:50% 50% 0 0;background:#137da0;border-top:12px solid #6de0e9}
.vapour{position:absolute;bottom:290px;width:22px;height:210px;border-left:10px solid #9deaf0;border-radius:50%;animation:rise 2.4s ease-in-out infinite}
.v1{left:280px}.v2{left:475px;animation-delay:.45s}.v3{left:665px;animation-delay:.9s}
.cloud{position:absolute;top:90px;left:120px;width:690px;height:270px;opacity:0}
.cloud i{position:absolute;bottom:0;background:#edf7f8;border-radius:50%;width:260px;height:210px}
.cloud i:nth-child(1){left:60px}.cloud i:nth-child(2){left:220px;bottom:55px;width:300px;height:270px}.cloud i:nth-child(3){left:400px}
.drops{position:absolute;inset:280px 80px 0;background:radial-gradient(ellipse at 20% 30%,#66dce8 0 9px,transparent 11px),radial-gradient(ellipse at 48% 55%,#66dce8 0 9px,transparent 11px),radial-gradient(ellipse at 75% 25%,#66dce8 0 9px,transparent 11px);opacity:0}
svg{position:absolute;inset:80px;width:100%;height:100%}.path{fill:none;stroke:#77e1e9;stroke-width:20;stroke-linecap:round;stroke-dasharray:1300;stroke-dashoffset:1300}
.label{position:absolute;bottom:300px;right:90px;font-size:52px;color:#9be9ef;font-weight:800}
.sun{animation:pulse 3s ease-in-out infinite alternate}.water{animation:wave 2.5s ease-in-out infinite alternate}
.sun .x{display:none}
.sun .x{display:none}
.scene.cloud .cloud{opacity:1;animation:drift 2.6s ease-in-out infinite alternate}.scene.cloud .vapour{opacity:.3}.scene.cloud .drops{opacity:1;animation:cloudDrops 1.4s ease-in-out infinite alternate}.scene.cloud .sun{animation:pulse 1.4s ease-in-out infinite alternate}.scene.cloud .water{opacity:.25}
.scene.rain .cloud{opacity:1}.scene.rain .drops{opacity:1;animation:rain 1s linear infinite}
.scene.rain .vapour{opacity:0}.scene.river .water{height:220px}.scene.river .path{animation:draw 2s .3s ease-out forwards}
.scene.river .sun{width:140px;height:140px;top:40px}
@keyframes pulse{to{transform:scale(1.12)}}@keyframes wave{to{transform:scaleY(1.08);filter:brightness(1.2)}}
@keyframes rise{0%{transform:translateY(60px);opacity:0}35%{opacity:1}100%{transform:translateY(-120px);opacity:0}}
@keyframes drift{to{transform:translateX(20px)}}@keyframes rain{to{transform:translateY(80px)}}
@keyframes draw{to{stroke-dashoffset:0}}@keyframes cloudDrops{from{transform:translateY(-24px) scale(.8);opacity:.25}to{transform:translateY(38px) scale(1.15);opacity:1}}
</style></head><body><main data-sequence>''' + "".join(sections) + '''</main>
<gm-include src="blocks/captions.html" file="captions.srt" position="bottom" offset="105" size="48" accent="#ffc96b" hold="0.35"/>
<audio src="build/voice.wav" data-volume="1"/>
</body></html>'''
with open("real-voice.html","w",encoding="utf-8") as f:f.write(html)
print(json.dumps({"duration":duration,"scene_durations":durations,"captions":len(sentences)},ensure_ascii=False))
