---
name: farachi-kinetic-typography
description: Design readable Persian kinetic typography, headline reveals, phrase captions, emphasis, and text motion synchronized to narration.
---

# FARACHI Kinetic Typography

## Purpose
Use text as a visual element without turning the video into a wall of subtitles. Typography should emphasize meaning, clarify structure, and reinforce the narration.

## Persian-first constraints
- Preserve RTL direction, joining, ZWNJ, punctuation, and Persian glyph forms.
- Never split a Persian word into individual characters for animation unless the renderer explicitly supports correct shaping and the effect has been verified.
- Prefer phrase, line, or whole-word units. Animate whole words or phrase groups, not isolated glyphs.
- Test Persian fonts and shaping in the actual renderer at final output size.
- Use a reliable Persian-capable font already available locally; do not assume a web font will load in CI.

## Choose a text treatment by purpose
- Headline: masked line reveal or concise scale/position settle.
- Key phrase: reveal one phrase at a time; emphasize one meaningful word.
- Definition: stable text with one highlighted term.
- Number/stat: count-up only when the numeric change itself matters; always show the exact final value.
- Comparison: align labels with the two compared visual objects.
- Captions: phrase-level by default, word highlighting only when aligned timestamps are reliable.

## Motion rules
- Establish static typography first: hierarchy, line length, line-height, alignment, contrast, and safe area.
- Use a small consistent set of treatments. Do not animate every word in every scene.
- Keep the text readable while it moves; avoid continuous movement during reading.
- Use masks or clipping for directional reveals when supported. If not, use a deterministic position/opacity reveal.
- Emphasis must correspond to spoken stress or a key concept, not arbitrary decoration.
- Keep captions visually separate from title and diagram labels.
- Limit the number of simultaneous text objects and avoid collision with visual focal points.

## Timing
- Headline/phrase reveal: commonly 0.30–0.60s.
- Word stagger: commonly 0.04–0.08s, capped so the phrase does not take too long to appear.
- Captions: exact start/end from the shared voice-motion timeline.
- Hold the final phrase long enough to read; do not fade it while the viewer is still processing it.

## Output
Provide text roles, exact Persian strings, direction/alignment, line breaks, style tokens, timing, and caption cue IDs. Never alter approved narration to fit an animation effect.

## QA
Inspect actual rendered frames for shaping, reversed punctuation, disconnected glyphs, clipped descenders, bad line breaks, ZWNJ errors, and overlap. Verify with a Persian-capable font at phone size.
