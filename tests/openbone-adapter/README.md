# FARACHI × OpenBone adapter test

This is a renderer integration test, not a homemade animation solver.

- Upstream source: [UXCentury/open-bone](https://github.com/UXCentury/open-bone)
- Pinned upstream revision: `5e3424da6e721c21644acf56d7261d778d57b41b`
- Packages: `@openbone/core`, `@openbone/runtime`, `@openbone/render-canvas` 0.4.13
- License: MIT for the OpenBone packages. Example character artwork is separately licensed; see `assets/eleven/LICENSE.md`.
- Integration: OpenBone's original `Skeleton`, `seekAnimation`, and `CanvasRenderer` are bundled without rewriting their animation algorithms.
- FARACHI adapter: `window.setTime(seconds)` maps absolute scene time to an upstream animation and calls `seekAnimation`; renderer output is drawn into the scene canvas.

The GitHub Actions workflow downloads the pinned upstream example document and its original textures, bundles the official packages, runs the FARACHI renderer, probes non-sequential deterministic seeking, runs QA, and uploads MP4/contact-sheet/report artifacts.

The sample's walk/jump/idle choreography is only a technical integration fixture. It is not a FARACHI character design or a quality-approved final animation.
