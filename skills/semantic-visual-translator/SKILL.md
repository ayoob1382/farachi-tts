---
name: farachi-semantic-visual-translator
description: Understands narration meaning and reference-video evidence, then translates each spoken semantic beat into a relevant, timed, explanatory motion-graphics action.
---

# FARACHI Semantic Visual Translator

## Mission

Turn the *meaning* of narration into visual explanations and motion. Learn reusable visual-explanation patterns from supplied reference videos, then apply those patterns to new narration without copying unrelated imagery, exact compositions, or another creator's distinctive sequence.

This is a directing and reasoning skill, not a standalone video-understanding model. It requires a multimodal vision-capable model or a human-reviewed evidence pack to inspect sampled frames/video, and transcript/audio timing from the upstream pipeline. Never claim to have watched a video when only metadata, a thumbnail, or a few frames were available.

## Core principle

**Meaning first, visual metaphor second, motion third, style last.**

A visual is valid only when a viewer can infer the spoken idea from the image/action with audio muted and captions hidden. A matching color palette or generic icon is not semantic alignment.

## Required inputs

- Approved narration text, preferably phrase/word timestamps from the final audio.
- Reference-video assets or a reference evidence pack: video ID, duration, frame timestamps, sampled frames/contact sheet, optional shot boundaries, OCR, transcript/ASR, and audio notes.
- Renderer capability inventory and current FARACHI visual identity (minimalist flat + line art).
- Target aspect ratio, fps, audience, and intended video duration.

If any input is missing, record the gap and proceed only with a clearly marked confidence reduction. Do not invent timestamps, visual events, text, or audio content.

## Phase A — Inspect reference videos as evidence

For every reference:
1. Confirm what was actually inspected: full video, sampled frames, audio, transcript, or metadata only.
2. Build a timestamped shot/event log. For each observed interval record composition, focal object, graphic elements, typography, palette roles, line/fill treatment, transitions, camera behavior, and visible motion.
3. Describe motion as state changes: what enters, where it moves, what transforms, what connects, what exits, and what remains held.
4. Identify the *explanatory relationship* between narration and image: definition, analogy, cause/effect, sequence, comparison, scale, uncertainty, evidence, or consequence.
5. Separate directly observed facts from interpretation. Attach timestamps/frame references to observations; label uncertain interpretations.
6. Note what makes the visual effective: information hierarchy, reveal order, spatial mapping, visual continuity, timing, and how the image changes as the spoken idea develops.

Do not infer a complete animation from a single still. If temporal evidence is sparse, mark motion behavior as unknown and design a conservative, original implementation.

## Phase B — Build a reusable visual grammar

Synthesize references into a compact `reference_visual_grammar.json` containing:
- visual principles and palette roles (not copied exact branding)
- shape and line-art vocabulary
- composition patterns and focal-point rules
- explanatory devices (e.g. progressive diagram build, object-to-symbol transformation, comparison split, timeline, scale change, flow/path)
- motion primitives and transition patterns
- pacing tendencies and hold behavior
- typography/caption treatment
- evidence timestamps and confidence for each extracted rule
- prohibited or weak patterns (decorative movement, irrelevant b-roll, repetitive filler)

Prefer recurring *design logic* over surface imitation. Do not average incompatible references blindly; retain distinct patterns and select one according to the concept.

## Phase C — Understand the narration

Read the complete narration before planning scenes. Split it into semantic beats, not mechanical sentence chunks. For every beat identify:
- explicit claim or question
- entities, actions, relationships, and changes
- underlying concept and intended viewer takeaway
- causal, temporal, comparative, hierarchical, quantitative, or uncertain structure
- prerequisite knowledge and likely misunderstanding
- emotional tone only when it changes the explanation
- exact phrase/time anchors and confidence

Resolve pronouns and references using surrounding context. Preserve the approved wording and factual meaning. If the narration is ambiguous or scientifically uncertain, do not silently choose an interpretation; flag it and propose a visual that communicates the uncertainty accurately.

## Phase D — Translate meaning into visible action

For each semantic beat:
1. Write a one-sentence visual thesis: "With sound muted, the viewer should understand that…"
2. Choose the simplest visual model that preserves the concept: concrete object, analogy, process diagram, relationship map, timeline, chart, comparison, symbolic transformation, or kinetic typography.
3. Define an explicit mapping: narration concept → visual object → visual action/relationship → intended inference.
4. Select a pattern from the learned visual grammar only if it genuinely serves this concept. Otherwise create a new composition using FARACHI's flat + line-art identity.
5. Specify the animation as a meaningful sequence of states. Every entrance, movement, transformation, connection, emphasis, and exit must explain something.
6. Keep one dominant focal point. Use labels only when needed; captions are not a substitute for explanatory graphics.
7. Make visual complexity proportional to semantic density. Split overloaded beats; use a clear hold after a key reveal.
8. Keep visuals original. Learn principles and techniques, not exact shot-by-shot copies.

## Mandatory phrase-to-visual contract

Every shot/event must include:
- `beat_id`, `narration_text`, `phrase_start`, `phrase_end`
- `concept`, `intended_takeaway`, `visual_thesis`
- `visual_metaphor_or_model` and why it is accurate
- `visible_entities` and their semantic roles
- `action_sequence` with initial state, action, final state, and hold
- `start_seconds`, `end_seconds`, and phrase/word anchors
- `reference_pattern_ids` plus evidence timestamps, or `original_design`
- `confidence`, assumptions, and unresolved ambiguity
- `muted_test`: what a viewer should infer without audio/captions
- `failure_risk`: likely misleading or ambiguous interpretation

## Phase E — Choreography and synchronization

Use the final narration audio as the timing master. Reuse the shared absolute timeline from FARACHI Voice, Caption & Motion Synchronization:
- schedule a visual event at or just after the phrase that introduces its meaning, unless deliberate foreshadowing is documented
- map each key reveal to a word/phrase anchor, not merely a scene-level start
- adapt build duration and holds to actual speech pace
- avoid arbitrary motion during pauses
- do not finish the explanation too early and leave dead time; add a meaningful second stage only if the concept develops
- preserve deterministic absolute-time animation and renderer-supported primitives
- never show all subtitles as one block; caption timing remains a separate but linked track

## Phase F — Semantic QA (hard gate)

Review every beat at minimum at its start, key reveal, and end. Use rendered frames/video where available.
Pass only if:
1. **Meaning match:** graphic communicates the exact spoken idea, not just the broad topic.
2. **Relationship match:** arrows, positions, scale, sequence, and transformations express the correct relationship.
3. **Temporal match:** the relevant visual change occurs when the phrase is spoken.
4. **No contradiction:** imagery does not imply a false cause, quantity, certainty, or scientific claim.
5. **Mute test:** the visual remains interpretable with audio and captions hidden.
6. **Style coherence:** minimal flat + line art, with consistent strokes, spacing, palette roles, and readable Persian.
7. **No filler:** no repeated loop, meaningless floating, or unrelated stock imagery.

Mark each check PASS/FAIL/UNCERTAIN with evidence. A failed semantic or relationship check blocks final approval. Revise the visual model before adjusting cosmetic details.

## Required outputs

- `reference_visual_grammar.json`: reusable, evidence-backed visual grammar.
- `narration_semantic_map.json`: beat-level concepts, relationships, takeaways, and uncertainty.
- `semantic_storyboard.md`: human-readable explanation of why each visual expresses each line.
- `semantic_shotlist.json`: renderer-ready scene/event contracts and absolute timing.
- `semantic_qa.json`: per-beat checks, confidence, evidence, and unresolved issues.

Keep outputs machine-readable, valid JSON, and compatible with existing storyboard-direction, graphic-motion, flat-visual-language, line-art-graphics, and voice-motion-sync skills. Do not invent renderer features; check the actual renderer contract before specifying effects.

## Failure conditions

Reject: generic icon-per-sentence output, topic-matching without meaning-matching, captions used as the only visual, unsupported visual claims, ungrounded reference-video claims, identical motion in every scene, repeated loops, and any final render that has not been visually inspected.
