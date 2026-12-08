---
name: farachi-storyboard-direction
description: Turn approved Persian narration into a scene-by-scene visual storyboard with concrete motion events, transitions, timing, and renderer-ready shot contracts.
---

# FARACHI Storyboard Direction

## Purpose
Translate the actual narration into a sequence of visual explanations. This is motion-graphics storyboarding, not character-animation blocking or a slide deck.

## Workflow
1. Read the complete approved narration and note its intended duration, audience, aspect ratio, and central takeaway.
2. Split narration into semantic beats: one claim, question, comparison, mechanism, or consequence per beat. Do not split mechanically at every sentence if one sentence contains multiple ideas.
3. For each beat, write the visual thesis: what should the viewer understand by looking, even with sound off?
4. Choose the most direct visual metaphor or evidence: object, process diagram, comparison, map, timeline, chart, symbolic transformation, or short typographic emphasis.
5. Define scene continuity. Reuse an object only when its identity helps the explanation; transform it when the idea changes.
6. Assign scene start/end times from the narration timeline, then define the visual events inside each scene.
7. Mark transitions by purpose: hard cut, match cut, shape transformation, or a motivated mask/wipe. Do not default to crossfades.
8. Check the storyboard against the actual renderer's capabilities before implementation.

## Required scene contract
Every scene must include:
- scene_id and purpose
- narration_segment_id and exact spoken text
- start_time, end_time, and important word/phrase anchors
- visual_thesis and focal_element
- composition and safe-area notes
- elements with stable IDs and semantic roles
- each element's start/end state, anchor, start time, duration, easing, and hold
- transition_in and transition_out
- caption cue IDs and timing
- assets/data required and their provenance
- verification frames and expected visual state

## Semantic match gate (mandatory before rendering)
- Build a phrase-to-visual traceability table: exact narration phrase → visible object/action → intended viewer takeaway.
- Ask whether the frame communicates that phrase if audio is muted. If not, it is not an adequate match.
- Do not use a scene-level broad theme to excuse individual phrase/image mismatch; the image must evolve as the narration introduces new ideas.
- The caption repeats the spoken phrase, while the graphic must illustrate or demonstrate its meaning. Caption presence alone does not count as visual alignment.
- When a metaphor is used, make the mapping legible and avoid symbols that suggest a different meaning (e.g. a funnel/checkmark for a phrase about difficulty finding a point).
- If script and renderer disagree, revise the storyboard/script or implement the missing visual event before render. Do not pass an output based on timing-only checks.

## Directing rules
- Show the concept being spoken about; decorative motion is not a substitute.
- Prefer one clear visual idea per beat. Split overloaded beats.
- A scene must change meaningfully while narration progresses. Do not let the animation finish early and leave a long dead hold unless the hold is intentionally needed for reading.
- Use holds deliberately after a reveal, comparison, key number, or conceptual turn.
- Vary visual grammar between scenes when the subject changes: diagram, object metaphor, typographic emphasis, chart, timeline, map, or editorial composition.
- Do not repeat a short animation to fill runtime.
- Avoid generic stock icon slides and unrelated b-roll.
- If the concept is abstract, make the relationships visible (cause/effect, before/after, scale, sequence, hierarchy, uncertainty).

## Output
Produce storyboard.md and machine-readable shotlist.json. Keep narration text and timing references traceable; do not silently rewrite approved narration.
