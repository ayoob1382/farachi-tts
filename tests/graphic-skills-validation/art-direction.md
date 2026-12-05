# FARACHI Graphic Skills Validation — Art Direction

## Visual thesis
Turn a noisy set of observations into one legible conclusion. The viewer should feel the progression, not merely read four separate slides: **scatter → filter → classify → connect → resolve**.

## Intended audience and format
- Persian educational short-form video.
- 9:16 vertical, 1080×1920, designed for phone viewing.
- Narration is conversational; captions are short, RTL, and synchronized to the four spoken beats.
- No characters, photorealism, 3D, or decorative stock footage.

## Style sheet
| Role | Value | Use |
|---|---|---|
| Background | `#F4F1E9` | Warm neutral canvas |
| Ink | `#172B35` | Contours, axes, primary text |
| Primary | `#2A9D8F` | Main signal / positive path |
| Accent | `#E9B44C` | Secondary category |
| Coral | `#E07A5F` | Contrast category |
| Support | `#B8B2A6` | Guides and quiet dividers |
| Surface | `#FFFEFA` | Cards and diagram panels |

- Typography: Vazirmatn/Vazir fallback stack; Persian RTL; 48 px bold captions, 1.55 line-height.
- Grid: 1080 px canvas; central 820 px visual field; 76–80 px horizontal safe margins.
- Shape vocabulary: circles, rounded rectangles, funnel polygon, bars, chart paths, check mark.
- Stroke system: 8–12 px structural contours; 15–18 px primary paths; 4 px secondary guides; round caps and joins.
- Depth policy: flat fills only; no bevels, texture, or heavy shadows.
- One focal point per beat; accent color is always reinforced by shape or position, never color alone.

## Timed storyboard
The renderer's fake-narration test produced a 19.007 s timeline. Visual phases are evenly divided by the timeline duration (4.752 s each); captions follow the actual sentence timings from `build/timings.json`.

1. **0–4.752 s — Art direction / visual thesis.** Scatter small coral data points around a central field. A funnel gathers them; a teal focal mark resolves the noise. The metaphor establishes the whole video's argument.
2. **4.752–9.504 s — Flat visual language.** Three equally weighted geometric cards (circle, triangle, diamond) sit inside one panel. Consistent spacing, semantic palette, and restrained geometry establish categories.
3. **9.504–14.255 s — Line Art.** A chart frame and two distinct paths draw progressively. End nodes appear only after the paths reach their destinations. The lines encode relationships rather than decoration.
4. **14.255–19.007 s — Graphic Motion.** Three bars grow upward from a common baseline; a trend arrow draws on; a check-mark result resolves beneath the chart.

## Scene action notes
- Beat 1: reduce scatter opacity and scale while revealing the funnel; the focal mark resolves last.
- Beat 2: reveal the card panel and settle it into the grid; no arbitrary bounce.
- Beat 3: reveal axes first, then primary and secondary routes, then endpoint nodes.
- Beat 4: grow bars from the shared baseline, draw the trend arrow, then reveal the final check.
- All transforms are derived from absolute `setTime(t)`; no timers, random values, or CSS keyframe motion.
- Hold the final result long enough to read.

## Renderer plan
- Existing FARACHI `render.js`; no replacement renderer.
- Chromium/Playwright frame capture, 1080×1920, 30 fps.
- Local scene and generated timing JSON; no external assets.
- Synthetic Persian narration and music are used for repeatable CI validation; this validates timing/mux, not the naturalness of the production TTS voice.
- QA: scene contract, deterministic seek A→B→A, visible change between beats, output dimensions/fps, audio stream, duration agreement, freeze/black scan, and contact sheet.

## Preview review and defect log
- First render passed the static audit, browser stage checks, seek determinism, media metadata, and freeze scan.
- Manual contact-sheet inspection found a real design defect: the chart bars were outside their SVG clip rectangle, so the DOM geometry changed but the bars were invisible.
- Corrective change: expanded the clip region to cover the graph and changed bars from overlapping width growth to separate upward-growing bars with a shared baseline.
- A pixel-level browser assertion now checks that the first teal bar is visibly present in the rendered frame. The corrected render must pass this assertion and be inspected again before the skill is considered fully approved.

## Acceptance rubric
- Clear visual thesis and one focal point per beat.
- Flat shapes have consistent geometry, spacing, and semantic color roles.
- Line art reveals meaningful relationships progressively.
- Graphic motion visibly changes the actual rendered pixels, not only DOM attributes.
- Persian captions remain RTL and readable at phone size.
- Deterministic A→B→A frame reproduction; no browser errors.
- No prolonged freeze, missing audio, incorrect dimensions, or duration mismatch.

## Status distinction
- Planned: this document and storyboard.
- Implemented: scene, timeline-driven animation, pixel assertions, and CI workflow.
- Rendered: only when the latest corrected workflow artifact exists.
- Visually inspected: first render inspected; corrected render remains pending until its new artifact is reviewed.
