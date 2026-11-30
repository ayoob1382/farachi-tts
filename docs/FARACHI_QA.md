# FARACHI QA CLI

This standalone QA script checks motion-scene contracts, common non-deterministic animation sources, local asset references, and rendered MP4 metadata using ffprobe.

## Usage

```bash
node scripts/farachi-qa.mjs --scene tests/example/scene.html --root tests/example
node scripts/farachi-qa.mjs --output output.mp4 --duration 60 --fps 30 --width 1920 --height 1080 --require-audio --visual-scan --contact-sheet review.jpg --samples 12 --cols 4
node scripts/farachi-qa.mjs --scene scene.html --root project --output final.mp4 --duration 60 --fps 30 --require-audio
```

Scene checks require `window.ready` and `window.setTime(t)`. Static warnings/errors flag clock-based or autonomous animation (timers, requestAnimationFrame, unseeded Math.random, CSS transitions/keyframes). Local missing assets and paths escaping the project directory fail. External URLs are warnings because render-time network access may be unreliable. Persian text also receives warnings when explicit RTL direction or CSS font-family declarations are absent.

Video checks validate file presence, video/audio streams, expected duration/resolution/frame rate, and audio/video stream duration mismatch. Optional `--visual-scan` flags prolonged black or frozen segments as warnings for review (not automatic failures, because deliberate holds can be valid). It also reports total freeze duration and the frozen-frame percentage; `MOTION_LOW` warns when that ratio exceeds 25% by default (tune with the API's `maxFreezeRatio` option). The optional `--contact-sheet review.jpg` command generates a tiled image sampled from the video (`--samples` controls count, `--cols` grid width). The browser probe tests actual HTML scene pages in Chromium: it checks readiness, page errors, non-empty screenshots, visible changes between times, and identical frames when seeking out of order. When a complete sample scene passes, five PNG frames are saved to the `qa-artifacts/` directory and uploaded as a GitHub Actions artifact for visual review. Visual review is still required; this tool does not judge artistic quality or anatomy/character correctness.

## Tests

`npm run test:qa` runs fixtures including valid and invalid scene contracts, deterministic-motion violations, asset failures/path traversal, CSS motion, CLI behavior, and FFmpeg-generated real MP4 fixtures. `npm run test:browser` uses Chromium to seek through the existing FARACHI sample scenes and verify frame determinism and non-static imagery.
