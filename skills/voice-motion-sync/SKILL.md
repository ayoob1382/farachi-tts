---
name: farachi-voice-motion-sync
description: Build one shared narration timeline for speech, word or phrase captions, scene changes, graphic motion, and sound effects; prevent subtitle blocks and visual drift.
---

# FARACHI Voice, Caption & Motion Synchronization

## Core rule
There must be one source of truth for time. Narration segments, caption cues, scene events, motion keyframes, and sound effects must all reference the same absolute audio timeline. Never independently estimate caption and animation timing after the voice is generated.

## Workflow
1. Use the final narration audio as the timing master. Confirm sample rate, channel count, duration, and leading/trailing silence.
2. Obtain word-level timestamps from the TTS alignment output when available. Otherwise use a forced aligner/audio analysis. For Gemini, synthesize complete scene narration clips (to respect request quotas) and use stable-ts to align the approved phrase text against the actual audio. For fake CI, phrase-sized clips may use their own PCM boundaries. Never divide sentence duration evenly among words. Do not split into tiny fragments that damage natural prosody.
3. Validate timestamps against the waveform and listen around sentence boundaries, pauses, names, numbers, and emphasized phrases.
4. Group words into readable caption phrases using syntax and meaning. Preserve exact spoken wording; avoid arbitrary fixed word counts.
5. Create a shared timeline with absolute seconds and/or integer frames. Convert seconds to frames once using the renderer fps and a documented rounding policy.
6. Place scene changes on semantic phrase boundaries, not merely every sentence. Let a scene's visual build evolve during the sentence when the idea develops.
7. Schedule motion events around the word or phrase that introduces their meaning. A key object should not appear before it is mentioned unless the visual is intentionally foreshadowing.
8. Let animation durations adapt to speech pace. If narration slows, extend a meaningful build or hold; if it speeds up, simplify or overlap supporting events without making text unreadable.
9. Add SFX only to motivated actions. Music accents may support emphasis but must never override intelligibility or force every cut onto a beat.
10. Validate the final render against the audio, not against estimated script duration.

## Timeline schema
Each event uses:
- id, type, start_seconds, end_seconds
- start_frame, end_frame
- source_segment_id and optional word_start/word_end
- visual_object_ids or caption_id
- event purpose and expected state

Required types include narration_segment, caption, scene_enter, scene_exit, element_enter, element_transform, element_exit, emphasis, and sfx.

## Caption rules
- Never show the entire transcript as one caption block.
- Prefer phrase-level captions; use word-level highlighting only when it improves comprehension or is an intentional kinetic-typography effect.
- Usually one or two short lines. Break at natural Persian clauses, not arbitrary character counts.
- Keep RTL direction, Persian punctuation, ZWNJ, Arabic/Persian character normalization, and shaping intact. Do not split a Persian word into glyphs or reorder fragments to animate characters.
- Avoid showing a new cue before the corresponding words are spoken. A small lead/lag is allowed only if deliberate and consistent.
- Keep captions clear of the main focal element and platform UI safe areas.

## Semantic synchronization gate (mandatory)
- Timing alignment and semantic alignment are separate pass/fail criteria. Correct timestamps cannot rescue an unrelated visual.
- Every caption cue must map to a specific visual state or event that expresses the phrase being spoken.
- Review frames with audio muted and captions hidden; a reviewer should still infer the spoken idea from the image, then compare that inference with the actual line.
- Mark a cue FAIL when the graphic contradicts, distracts from, or merely decorates the narration. Revise before rendering.

## Motion pacing
- Match the semantic density of speech: a simple claim may need one reveal and a hold; a process explanation may need multiple progressive stages.
- Avoid filling every pause with movement. A pause can be a meaningful visual hold.
- If an animated element completes before the narration has finished explaining it, add a meaningful second-stage action, comparison, annotation, or hold—not random floating.
- If visuals lag behind speech, simplify the scene or move the relevant reveal earlier while preserving semantic alignment.
- For each important phrase, verify a frame just before, during, and after the phrase.

## Validation
- Compare audio duration, video duration, and final caption end time.
- Check every caption cue at its start, midpoint, and end.
- Check every scene transition against the corresponding spoken phrase.
- Inspect difficult Persian glyphs, RTL order, line breaks, and clipping at phone size.
- Seek frames in non-monotonic order (A→B→A) to verify deterministic state and no accumulated animation state.
- Report alignment coverage and any words without reliable timestamps. Never claim word-level sync if only sentence-level timing exists.
