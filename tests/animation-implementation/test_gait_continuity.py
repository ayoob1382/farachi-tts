# Experimental repaired gait: quintic Hermite swing with matched endpoint velocity.
# Standalone numerical test; does not execute the upstream renderer.
import math
D=.62; S=24; lift=3.4; heel=15; ankleY=118.4; ground=120; toe=4.2
def smooth(e0,e1,x):
 t=max(0,min(1,(x-e0)/(e1-e0))); return t*t*(3-2*t)
def stance(u):
 x=40+S/2-S*u/D; peel=smooth(D-.14,D,u); th=heel*peel*math.pi/180
 px=x+toe; ox=-toe; oy=ankleY-ground
 return (px+ox*math.cos(th)-oy*math.sin(th), ground+ox*math.sin(th)+oy*math.cos(th))
def deriv(f,x,h=1e-6):
 a=f(x-h); b=f(x+h); return ((b[0]-a[0])/(2*h),(b[1]-a[1])/(2*h))
def q5(p0,p1,v0,v1,s):
 A=p1-p0-v0; B=v1-v0
 c3=10*A-4*B; c4=-15*A+7*B; c5=6*A-3*B
 return p0+v0*s+c3*s**3+c4*s**4+c5*s**5
p0=stance(D-1e-8); p1=stance(1e-8)
v0=tuple(a*(1-D) for a in deriv(stance,D-1e-5)); v1=tuple(a*(1-D) for a in deriv(stance,1e-5))
def swing(s):
 x=q5(p0[0],p1[0],v0[0],v1[0],s)
 y=q5(p0[1],p1[1],v0[1],v1[1],s)-lift*math.sin(math.pi*s)**2
 return (x,y)
def velocity(f,x,h=1e-5):
 a=f(max(0,x-h)); b=f(min(1,x+h)); den=min(1,x+h)-max(0,x-h)
 return tuple((b[i]-a[i])/den for i in (0,1))
def dist(a,b): return math.hypot(a[0]-b[0],a[1]-b[1])
# Compare swing normalized phase velocities with stance cycle-fraction velocity.
vs0=tuple(a*(1-D) for a in deriv(stance,D-1e-5)); vs1=tuple(a*(1-D) for a in deriv(stance,1e-5))
vw0=tuple(a/(1-D) for a in velocity(swing,1e-5)); vw1=tuple(a/(1-D) for a in velocity(swing,1-1e-5))
start_gap=dist(stance(D-1e-8),swing(1e-8)); end_gap=dist(swing(1-1e-8),stance(1e-8))
v_start_gap=dist(vs0,vw0); v_end_gap=dist(vw1,vs1)
samples=[swing(i/1000) for i in range(1001)]
checks={"position_start":start_gap<.001,"position_end":end_gap<.001,"velocity_start":v_start_gap<.05,"velocity_end":v_end_gap<.05,"finite":all(math.isfinite(z) for p in samples for z in p),"no_excessive_horizontal":max(abs(p[0]-40) for p in samples)<30}
print({"position_gap_start":start_gap,"position_gap_end":end_gap,"velocity_gap_start":v_start_gap,"velocity_gap_end":v_end_gap,"swing_min_y":min(p[1] for p in samples),"swing_min_x":min(p[0] for p in samples),"swing_max_x":max(p[0] for p in samples),"checks":checks,"pass":all(checks.values())})
assert all(checks.values())
