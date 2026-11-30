"""Compact numerical weight-shift/2-link IK test. Prototype, not renderer-integrated."""
import math
FPS=30
L1,L2=95.0,100.0

def clamp(x,a,b): return max(a,min(b,x))
def smooth(u):
 u=clamp(u,0,1); return u*u*(3-2*u)
def foot(t,side):
 phase=(t/1.5+(0.5 if side>0 else 0))%1
 if phase<.6: return (480+side*70+(20-40*phase/.6),390,True)
 u=(phase-.6)/.4
 return (480+side*70+(-20+40*smooth(u)),390-55*math.sin(math.pi*u)**2,False)
def hip(t):
 p=2*math.pi*t/3
 shift=18*math.sin(p); bounce=6*math.cos(2*p)
 return (480+shift,235+bounce)
def solve_ik(h,a,side):
 dx,dy=a[0]-h[0],a[1]-h[1]; d=math.hypot(dx,dy)
 if d>L1+L2 or d<abs(L1-L2): return None
 along=(L1*L1-L2*L2+d*d)/(2*d)
 perp=math.sqrt(max(0,L1*L1-along*along))
 ux,uy=dx/d,dy/d
 return (h[0]+along*ux-side*perp*uy,h[1]+along*uy+side*perp*ux)
def dist(a,b): return math.hypot(a[0]-b[0],a[1]-b[1])
def run():
 upper,lower=[],[]; unreachable=0
 for i in range(91):
  t=i/FPS; h=hip(t)
  for side in (-1,1):
   f=foot(t,side); k=solve_ik(h,f[:2],side)
   if k is None: unreachable+=1; continue
   upper.append(abs(dist(h,k)-L1)); lower.append(abs(dist(k,f[:2])-L2))
 result={"samples":91,"fps":FPS,"duration_seconds":3,"unreachable_samples":unreachable,
  "max_upper_length_error":max(upper),"max_lower_length_error":max(lower),
  "numeric_pass":unreachable==0 and max(upper)<1e-6 and max(lower)<1e-6,
  "visual_status":"FAIL_FOR_PRODUCTION; schematic contact sheet reviewed, legs crossing and support transfer poorly readable"}
 print(result)
 assert result["numeric_pass"]
if __name__=="__main__": run()
