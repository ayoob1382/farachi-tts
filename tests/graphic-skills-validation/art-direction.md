# FARACHI Graphic Skills Validation — Art Direction

## Visual thesis
Turn a noisy set of observations into one legible conclusion. The viewer should feel the progression, not merely read separate slides: **scatter → filter → classify → connect → resolve**.

## Format and style
- Persian educational short-form video, 9:16 vertical, 1080×1920, mobile-first.
- Visual language: minimalist flat shapes + purposeful line art; no characters, photorealism, 3D, or decorative stock footage.
- Palette: warm neutral background `#F4F1E9`; ink `#172B35`; teal `#2A9D8F`; amber `#E9B44C`; coral `#E07A5F`; support `#B8B2A6`; surface `#FFFEFA`.
- Typography: Persian-capable Vazirmatn/Vazir fallback stack; RTL captions; 48 px bold; 1.55 line-height.
- 1080 px canvas; central 820 px visual field; 76–80 px horizontal safe margins; captions fixed in a lower safe-area panel.
- Flat fills, consistent 8–12 px structural strokes, round caps/joins, no bevels or heavy shadows.
- One focal point per beat; semantic color is reinforced by shape and position, not color alone.

## Narration and caption contract
The test script is divided into eight phrase-sized TTS segments. Each phrase is generated as its own segment, so `build/timings.json` contains exact start/end boundaries for each cue. The scene displays only the currently spoken phrase and clears the caption during pauses.
This verifies **phrase/segment-level synchronization**, not forced word-level alignment inside a TTS segment. The test must not claim word timestamps.

## Timed storyboard
The four visual beats are tied to the narration timing data, not to equal quarters of total video duration:

1. **Segments 1–2 — Storyboard / art direction:** scatter coral data points; progressively gather them through a funnel; resolve the teal focus mark last.
2. **Segments 3–4 — Flat visual language / shot composition:** reveal three geometric category cards in a balanced panel; maintain focal hierarchy and negative space.
3. **Segments 5–6 — Line art / diagram animation:** reveal axes, draw two meaningful routes, then reveal endpoint nodes only after the connectors arrive.
4. **Segments 7–8 — Graphic motion / infographic:** grow three bars from a shared baseline, draw a trend arrow, and reveal the concluding check mark.

For each beat, start and end are read from the paired narration segment boundaries in `timings.json`. All object states are functions of absolute `setTime(t)`; the scene is deterministic at arbitrary seek times.

## Renderer and validation
- Existing FARACHI `render.js`; no replacement renderer or external animation framework.
- Chromium/Playwright frame capture at 1080×1920 and 30 fps.
- Local scene and generated timing JSON; no external assets.
- Synthetic Persian speech and music make CI reproducible. They validate timeline/mux behavior, not the naturalness of production TTS.
- Automated checks: eight non-overlapping phrase cues, caption replacement/clearing, RTL direction, safe-area bounds, stage-to-narration mapping, progressive connector reveal, endpoint order, visible chart pixels, A→B→A deterministic frames, browser errors/failed assets, output dimensions/fps/audio/duration, freeze/black scan, and contact sheet.

## Acceptance and honest limits
- Storyboard, flat/line-art language, shot composition, diagram sequence, timing/easing and phrase-level voice sync are exercised by the browser render.
- Kinetic typography is only partially exercised: RTL phrase captions are verified, but a separate animated headline treatment is not yet rendered.
- Infographic motion is exercised with a schematic bar chart; it is not a factual dataset and must not be presented as measured data.
- Word-level forced alignment is not implemented by this test fixture.
- Passing CI establishes technical correctness for this fixture, not a guarantee of artistic quality across arbitrary scripts. Human review of the final contact sheet/video remains required.
