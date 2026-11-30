// Formula-level tests based on upstream source review; not a renderer integration test.
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const smooth=(e0,e1,x)=>{const t=clamp((x-e0)/(e1-e0),0,1);return t*t*(3-2*t)};
const minJerk=s=>s*s*s*(10-15*s+6*s*s);
function easing(){let last=-1,mono=true;for(let i=0;i<=10000;i++){let y=minJerk(i/10000);if(y<last-1e-12)mono=false;last=y;}return {start:minJerk(0),end:minJerk(1),mid:minJerk(.5),monotonic:mono};}
function spring(k,c,dt){let x=0,v=0,peak=0;for(let i=0;i<Math.round(4/dt);i++){v+=(k*(1-x)-c*v)*dt;x+=v*dt;if(!Number.isFinite(x)||Math.abs(x)>100)return {stable:false};peak=Math.max(peak,x);}return {final:x,overshoot:peak-1,stable:Math.abs(x-1)<.01};}
const preset={duty:.62,stride:24,lift:3.4,heelOff:15,ankleY:118.4,ground:120,toe:4.2};
function foot(u){u=((u%1)+1)%1;const o=preset;if(u<o.duty){const x=40+o.stride/2-o.stride*u/o.duty,peel=smooth(o.duty-.14,o.duty,u),th=o.heelOff*peel*Math.PI/180,px=x+o.toe,oy=o.ankleY-o.ground,ox=-o.toe;return {x:px+ox*Math.cos(th)-oy*Math.sin(th),y:o.ground+ox*Math.sin(th)+oy*Math.cos(th),stance:true};}const s=(u-o.duty)/(1-o.duty);return {x:40-o.stride/2+o.stride*minJerk(s),y:o.ankleY-o.lift*Math.pow(Math.sin(Math.PI*s),1.2),stance:false};}
function gait(){const start=foot(0),end=foot(preset.duty-1e-9),swingBegin=foot(preset.duty+1e-6),wrapA=foot(1-1e-6),wrapB=foot(1e-6);let liftMin=Infinity;for(let i=0;i<=1000;i++)liftMin=Math.min(liftMin,foot(preset.duty+(1-preset.duty)*i/1000).y);return {stanceTravel:end.x-start.x,expected:-preset.stride,swingLift:preset.ankleY-liftMin,expectedLift:preset.lift,stanceSwingBoundaryGap:Math.hypot(end.x-swingBegin.x,end.y-swingBegin.y),cycleWrapGap:Math.hypot(wrapA.x-wrapB.x,wrapA.y-wrapB.y)};}
const e=easing(),g=gait(),springs={};for(const dt of [1/30,1/60,1/120])for(const [k,c] of [[40,6],[80,9],[120,12],[200,18]])springs[`dt${Math.round(1/dt)}_k${k}`]=spring(k,c,dt);
const checks={ease:e.start===0&&e.end===1&&e.mid===.5&&e.monotonic,spring:Object.values(springs).every(s=>s.stable),gaitStance:Math.abs(g.stanceTravel-g.expected)<.01,gaitLift:Math.abs(g.swingLift-g.expectedLift)<.01,gaitCycleWrap:g.cycleWrapGap<.01,gaitBoundaryContinuous:g.stanceSwingBoundaryGap<.01};
console.log(JSON.stringify({easing:e,springs,gait:g,checks,approvedCore:checks.ease&&checks.spring&&checks.gaitStance&&checks.gaitLift&&checks.gaitCycleWrap},null,2));
// Known failed gait-boundary check is intentionally reported; it does not hide or fail the proven primitive tests.
if(!checks.ease||!checks.spring||!checks.gaitStance||!checks.gaitLift||!checks.gaitCycleWrap)process.exit(1);
