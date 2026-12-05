"""Standalone numeric test for hand-object pickup coupling. No FARACHI renderer dependency."""
import math

FLOOR = 420.0

def smooth(u):
    u = max(0.0, min(1.0, u))
    return u*u*(3.0-2.0*u)

def hand(t):
    if t < .8:
        return (440+90*smooth(t/.8), FLOOR-85)
    if t < 1:
        return (530, FLOOR-85)
    if t < 1.7:
        return (530, FLOOR-85-60*smooth((t-1)/.7))
    return (530, FLOOR-145)

def object_position(t):
    start = (560, FLOOR-45)
    if t < .95:
        return start
    h = hand(t)
    if t < 2.2:
        return (h[0]+30, h[1]+40)
    released = (560, FLOOR-105)
    u = max(0.0, min(1.0, (t-2.2)/.4))
    return (released[0], released[1]+80*u*u)

def distance(a,b):
    return math.hypot(a[0]-b[0],a[1]-b[1])

def test():
    # fixed local offset throughout coupling interval
    offsets=[]
    for i in range(31,66):
        t=i/30
        h,o=hand(t),object_position(t)
        offsets.append(distance((o[0]-h[0],o[1]-h[1]),(30,40)))
    max_offset_error=max(offsets)
    # sampled boundary continuity around grasp start and release start
    couple_gap=distance(object_position(.95-1e-6),object_position(.95+1e-6))
    release_gap=distance(object_position(2.2-1e-6),object_position(2.2+1e-6))
    # hold static (t in 1.7..2.2)
    hold={object_position(i/30) for i in range(51,66)}
    # monotonic downward release path (screen-space y increases downwards)
    ys=[object_position(i/30)[1] for i in range(66,78)]
    drop_ok=all(ys[i] <= ys[i+1] for i in range(len(ys)-1))
    result={
        "max_offset_error":max_offset_error,
        "coupling_boundary_gap":couple_gap,
        "release_boundary_gap":release_gap,
        "hold_static":len(hold)==1,
        "release_drop_monotonic":drop_ok,
        "pass":max_offset_error<1e-9 and couple_gap<.01 and release_gap<.01 and len(hold)==1 and drop_ok
    }
    print(result)
    assert result["pass"]
if __name__=="__main__":
    test()
