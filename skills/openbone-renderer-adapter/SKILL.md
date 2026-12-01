---
name: openbone-renderer-adapter
description: Integrates the upstream OpenBone 2D skeletal animation runtime and Canvas renderer with FARACHI's deterministic HTML/Playwright frame renderer.
---

# OpenBone → FARACHI Renderer Adapter

## Purpose
Use OpenBone's original runtime and renderer as an upstream animation system inside FARACHI. This is an integration adapter, not a rewritten animation engine.

## Pinned integration baseline
- Upstream: https://github.com/UXCentury/open-bone
- Revision inspected: 5e3424da6e721c21644acf56d7261d778d57b41b
- NPM packages: @openbone/core, @openbone/runtime, @openbone/render-canvas
- Baseline package version inspected: 0.4.13
- License: MIT. Review every external art/audio asset separately.

## Correct API for deterministic rendering
Do not use the real-time OpenBoneInstance.advance(dt) loop for FARACHI's out-of-order frame workers.

Use the upstream exports:
- parseDocument and textureAssets from @openbone/core
- Skeleton and seekAnimation from @openbone/runtime
- CanvasRenderer from @openbone/render-canvas

For each FARACHI absolute timestamp:
1. Select the intended upstream animation and compute its local time from the scene timeline.
2. Call seekAnimation(skeleton, animation, localTime). The upstream implementation restores setup pose, samples the source animation, updates world transforms, and deterministically replays particles to the requested time.
3. Call CanvasRenderer.render(skeleton, options) to draw the resulting pose.
4. Never accumulate time or rely on the previous rendered frame.

## FARACHI contract
The enclosing HTML scene must:
- Set window.ready = true only after the document and all referenced textures have loaded.
- Expose window.setTime(seconds) and derive the full pose from that absolute timestamp.
- Be deterministic when sampled in any order.
- Use only local, pinned assets during CI rendering; do not rely on browser-time remote requests.
- Keep the adapter thin. Do not copy or reimplement OpenBone's rig, constraints, interpolation, particle, or drawing algorithms.

## Build and render
Bundle the original ESM/TypeScript package entrypoints for the browser using a pinned bundler (the current integration test uses esbuild). The scene can then load the generated bundle and original .obone document/assets. The FARACHI renderer serves local HTML, JS, JSON, PNG, JPEG, and WebP files.

## Acceptance tests
A candidate integration is not approved merely because imports compile. Require:
- all upstream document textures decode before window.ready;
- browser console/page errors are absent;
- meaningful pose changes across representative walk/idle/action timestamps;
- seeking to A, then B, then A reproduces byte-identical pixels for A;
- actual render.js MP4 output succeeds at FARACHI's target resolution and frame rate;
- FFprobe confirms output duration, dimensions, frame rate and codec;
- contact sheet and sampled motion are visually reviewed;
- static QA warnings are recorded rather than hidden.

## Current fixture and limitations
The integration fixture is OpenBone's upstream Walker example (walk, jump, idle) with its original art. It validates the runtime-to-renderer bridge, not a custom FARACHI character, production walk-cycle quality, Persian typography, narration sync, or the full feature set of every OpenBone constraint. Do not claim those capabilities have passed until separate scenes test them.