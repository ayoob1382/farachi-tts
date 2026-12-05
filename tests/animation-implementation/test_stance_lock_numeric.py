"""Numerical gait prototype: two-link IK + stance foot world-lock, 30 fps."""
import math, json
FPS, DUR = 30, 3.0
STEP, DUTY, LIFT = 150.0, 0.62, 64.0
L1, L2 = 112.0, 112.0

def smooth(u):
    u = max(0.0, min(1.0, u)); return u*u*(3.0-2.0*u)

def foot_local(cycle, offset):
    phase = (cycle + offset) % 1.0
    if phase < DUTY:
        u = phase / DUTY
        return STEP*DUTY*(0.5-u), 418.0, True
    u = (phase-DUTY)/(1.0-DUTY)
    x = -STEP*DUTY*0.5 + STEP*DUTY*smooth(u)
    y = 418.0 - LIFT*math.sin(math.pi*u)**2
    return x, y, False

def hip(cycle):
    return 430.0 + STEP*cycle, 260.0 + 5.0*math.sin(4.0*math.pi*cycle+math.pi/2)

def ik(h, f):
    dx,dy=f[0]-h[0],f[1]-h[1]; d=math.hypot(dx,dy)
    if d < abs(L1-L2) or d > L1+L2 or d == 0: return None
    a=(L1*L1-L2*L2+d*d)/(2*d); p=math.sqrt(max(0.0,L1*L1-a*a)); ux,uy=dx/d,dy/d
    candidates=((h[0]+a*ux-p*uy,h[1]+a*uy+p*ux),(h[0]+a*ux+p*uy,h[1]+a*uy-p*ux))
    return max(candidates,key=lambda k:k[0])

def length(a,b): return math.hypot(a[0]-b[0],a[1]-b[1])

def run():
    max_upper=max_lower=0.0; unreachable=0; lock_err=0.0; wrap_gap=0.0; frames=int(FPS*DUR)+1
    for leg,offset in enumerate((0.0,0.5)):
        segments=[]; current=[]; previous_cycle=None; start_pose=end_pose=None
        for i in range(frames):
            t=i/FPS; cycle=(t/DUR)%1.0; h=hip(cycle); fx,fy,stance=foot_local(cycle,offset); f=(h[0]+fx,fy)
            if i==0: start_pose=f
            if i==frames-1: end_pose=f
            if previous_cycle is not None and cycle<previous_cycle and current: segments.append(current); current=[]
            if stance: current.append(f[0])
            elif current: segments.append(current); current=[]
            k=ik(h,f)
            if k is None: unreachable+=1
            else:
                max_upper=max(max_upper,abs(length(h,k)-L1)); max_lower=max(max_lower,abs(length(k,f)-L2))
            previous_cycle=cycle
        if current: segments.append(current)
        for seg in segments:
            if len(seg)>1: lock_err=max(lock_err,max(seg)-min(seg))
        wrap_gap=max(wrap_gap,length(start_pose,end_pose))
    result={'fps':FPS,'duration_seconds':DUR,'sample_count':frames,'unreachable_targets':unreachable,'max_upper_length_error':max_upper,'max_lower_length_error':max_lower,'stance_world_x_variation_max':lock_err,'cycle_wrap_foot_position_gap':wrap_gap,'numeric_pass':unreachable==0 and max_upper<1e-6 and max_lower<1e-6 and lock_err<1e-6 and wrap_gap<1e-6,'visual_status':'FAIL_FOR_PRODUCTION: inspected contact sheet shows awkward knee overlap/crouched gait; do not integrate'}
    print(json.dumps(result,indent=2)); assert result['numeric_pass']
if __name__ == '__main__': run()
