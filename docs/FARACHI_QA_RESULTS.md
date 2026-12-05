# FARACHI QA — Verified Results

**Branch:** `feat/farachi-motion-skills`

## Implemented

- Scene-contract static checks: `window.ready`, `window.setTime(t)`, missing local assets, project-root path escape.
- Determinism checks: unseeded randomness, wall-clock calls, timers, requestAnimationFrame, CSS transitions/keyframes.
- Persian typography warnings: missing explicit RTL direction or CSS font-family.
- Render output checks via ffprobe: file/streams, duration, resolution, FPS, audio/video stream durations.
- Visual signal checks via FFmpeg: long black sections, frozen intervals, total frozen time, frozen-frame percentage, `MOTION_LOW` warning.
- Contact-sheet generation.
- Chromium probe for actual scene readiness, JS/console errors, screenshot size, image change over time, and same-time frame determinism after out-of-order seeking. PNG evidence is uploaded as a GitHub Actions artifact.

## CI test results

- **20 QA tests passed, 0 failed** on run [46503312580](https://github.com/ayoob1382/farachi-tts/actions/runs/46503312580).
- **Browser probe: 1 passed, 2 skipped**. The two skipped scenes do not have committed `timings.json`; the complete 60-second scene was tested.
- Full 60-second diagnostic render **passed** on [46502169655](https://github.com/ayoob1382/farachi-tts/actions/runs/46502169655).

## Render inspection

Verified output: H.264 video + AAC audio, **1920×1080, 30 fps, 60.000 seconds**. The output was decoded with FFmpeg and inspected at five timestamps.

The visual review confirms the character and phone move, the cards and final symbol animate, and the layout is clearer after moving the character and reserving the caption area. This is still a minimalist diagnostic scene, not a production-ready FARACHI video.

The QA scanner reports **29.5 seconds frozen out of 60 (49.2%)** for this test render. This is a warning, not a pass on artistic quality; the long holds should be reviewed and replaced with meaningful scene choreography rather than filler loops.

## Test-only audio

The diagnostic render uses synthetic narration/audio to exercise the audio/video pipeline. It is not publishable voiceover and must not be used as a finished video.

## Remaining work

- Improve the motion pacing and character acting; the frozen-frame warning is currently high.
- Visual quality is manually reviewed from contact sheets; the automated checks do not judge art direction, anatomy, storytelling, or scientific correctness.
- The renderer workflow YAML was updated to pin checkout to the event commit and cancel stale runs. That workflow configuration was syntax-checked locally; this specific configuration change has not been dispatched as a new full-render run.
