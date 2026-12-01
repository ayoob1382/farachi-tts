# FARACHI Upstream Skill Adapter Plan

## Why
FARACHI already has a browser renderer. The goal is to reuse upstream motion/animation implementations and adapt their interfaces, rather than inventing replacement animation mathematics.

## Renderer contract
Source: `render.js` on branch `feat/farachi-motion-skills`.
- Scene HTML loaded with Playwright, viewport 1920x1080.
- `window.ready === true` signals scene assets/timeline are loaded.
- `window.setTime(seconds)` must render deterministic pose for that absolute time; renderer samples frames out of order across parallel workers.
- `timings.json` defines duration and sentence anchors, loaded by renderer from root.

## Upstream candidates already inspected
| Source | Relevant capability | Adapter type | Status |
|---|---|---|---|
| [line-art-animation](https://github.com/JDhruv14/line-art-animation) `lib/gait.ts` + `lib/motion.ts` | gait solver + motion primitives | source/module bridge to scene's absolute-time function | inspected only; not yet integrated |
| [rossark-motion-skill](https://github.com/rossark0/rossark-motion-skill) `MOTION.md` | motion direction, recipe and timing rules | director/scene planning layer | read; not executable library |
| [art-motion](https://github.com/Hostlife22/art-motion) `scripts/engine/clip.js` | cue-based canvas clip runtime | potential runtime bridge/port only after compatibility assessment | inspected only; not drop-in tested |

## Integration steps
1. Pin and inspect upstream commit and license.
2. Choose build/transport method for original source (prefer build output/vendor source; do not hand-rewrite math).
3. Implement a minimal wrapper whose responsibility is only: convert scene time to upstream API inputs, invoke source-native function, and map returned pose to scene transforms.
4. Build a minimal isolated scene using actual upstream code and FARACHI `window.ready/window.setTime` interface.
5. Execute real `render.js`; validate that it renders, sample multiple frames, inspect contact sheet for visual issues, and verify deterministic results when timestamps are sampled in non-sequential order.
6. Document results with separate numerical and visual verdicts. If visual quality fails, adjust adapter/character presentation/skill configuration first; only propose upstream algorithm changes if source itself is demonstrably incompatible or defective.

## Explicit non-goals
- Rebuild gait, IK, easing, spring, or animation primitives from scratch as the default strategy.
- Treat a passing numerical script or heuristic score as visual approval.
- Integrate experimental hand-drawn prototypes into production scene code.

## Current work
The stance-lock and weight-shift homemade prototypes are diagnostic only and visually rejected. The next experiment should use the original upstream line-art gait module via a thin adapter and real FARACHI render, not another homemade gait implementation.
