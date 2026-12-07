---
name: farachi-timing-easing
description: Choose readable, intentional durations, easing, stagger, holds, and overlaps for deterministic educational motion graphics.
---

# FARACHI Timing & Easing

## Purpose
Make motion feel deliberate and readable while remaining exactly seekable by the existing renderer. This guide is renderer-agnostic: express timing as absolute timestamps or frames and implement through the supported scene contract.

## Choose intent first
For every motion event define its job: reveal, explain, connect, transform, emphasize, reposition, or exit. If movement has no semantic or compositional job, remove it.

## Easing defaults
- Enter/reveal: ease-out, fast initial movement and gentle settle.
- Exit: ease-in, gentle start and faster departure.
- Reposition: ease-in-out.
- Continuous flow: linear only when constant speed communicates flow.
- Overshoot: rare, small, and only for playful emphasis; avoid on serious science or data.
Use a small shared easing vocabulary per video. Do not mix curves without a reason.

## Practical starting ranges
These are starting points, not hard rules; speech and reading time take priority.
- Small icon/label reveal: 0.20–0.45s.
- Main graphic/object reveal: 0.35–0.75s.
- Large composition move: 0.60–1.40s.
- Camera-like push/pan: 0.80–2.00s.
- Line draw-on: 0.30–1.20s depending on path length and explanatory complexity.
- Brief emphasis: 0.15–0.35s.
- Reading hold: at least the time needed to read the content; add time for unfamiliar terms and numbers.
- Caption phrase: derive from aligned speech and natural pauses, not a universal fixed duration.

## Stagger and overlap
- Reveal related items sequentially when order matters.
- Use modest offsets (roughly 0.04–0.12s) for sibling elements; avoid long cascades.
- Limit simultaneous high-attention motion. Keep one primary action, with secondary support only.
- Overlap related actions when they form one continuous explanation; do not overlap unrelated reveals.
- Add a settle/hold after important information so the viewer can process it.

## Physical intuition
Use anticipation, arcs, follow-through, and weight only when they help explain a physical action or make a transition feel coherent. Most diagram motion should remain precise rather than bouncy.

## Deterministic contract
All properties must be derived from absolute timeline time (or frame index). No accumulated transforms, wall-clock timers, unseeded randomness, or animations that cannot be frozen at arbitrary time.
For each element store stable ID, initial/final state, anchor, start, duration, easing, overlap, and hold.

## Failure diagnosis
- Robotic: linear easing on discrete motion; use an eased curve.
- Floaty: too much travel or duration; shorten and reduce distance.
- Chaotic: too many simultaneous elements; restore hierarchy.
- Dead after early reveal: add a meaningful next stage or intentional hold.
- Hard to read: slow the reveal, simplify the text, or hold the final state.
- Repetitive: vary the motion mechanism according to meaning, not randomly.

## QA
Inspect start, midpoint, end, and transition boundaries. Check A→B→A seeking. Confirm motion does not finish far before narration, and the final hold is intentional.
