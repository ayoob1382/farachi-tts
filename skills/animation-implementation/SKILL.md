---
name: animation-implementation
description: Practical, source-informed implementation recipes for deterministic animation in FARACHI. Contains techniques that passed numerical tests, partial techniques with explicit limitations, and rejected techniques that must not be used without retesting.
---

# FARACHI Animation Implementation (Experimental, Test-Scoped)

This skill is an implementation supplement to the director and 2D-animation skills. It is not a general claim that all upstream code is production-ready. Techniques are included only with a test status.

## Proven numerical building blocks

### 1) Minimum-jerk easing — PASS (numeric)
Use for smooth one-shot movement from start to finish:
`p(u)=u^3(10-15u+6u^2)`, where `u` is clamped to [0,1].
- Tested: endpoints 0 and 1, 10,001 sampled points, monotonicity, midpoint = 0.5.
- Good for: movement, object reveal, camera/shape transitions.
- Do not use for continuously moving tracks where velocity should remain constant.

### 2) Damped spring — PASS with parameter scope (numeric)
Upstream spring equation:
`v += (k*(target-x)-c*v)*dt; x += v*dt`
Tested target=1, initial x=v=0, 4s settling, at 30/60/120 fps:
- k=40, c=6: settles, overshoot about 16–18%.
- k=80, c=9: settles, overshoot about 13–15%.
- k=120, c=12: settles, overshoot about 9–12%.
- k=200, c=18: settles, overshoot about 2–6%.
Use spring only for secondary motion (soft settle, dangling parts, elastic response). These are tested values for the tested timestep range, not a universal stability proof. The equation is frame-step dependent; do not run it with arbitrary huge dt. Clamp dt or use substeps for irregular render intervals. If zero overshoot is required, use easing instead.

### 3) Seeded randomness — design rule, not runtime test
Never randomize every rendered frame. Seed variations once per item/scene so rendering frames out of order stays deterministic. The upstream implementation was inspected but not fully runtime-tested.

## Walking gait — PARTIAL PASS / boundary issue

The upstream gait solver was numerically inspected and its stance/swing phase equations reproduced:
- FLAG: planted foot displacement was -23.443 units vs expected -24 (error ≈0.557 units), due to toe-pivot roll in the full equation. Do not claim exact stride travel.
- PASS: swing maximum lift matches configured lift (3.4 units).
- PASS: cycle wrap at phase 1 to phase 0 is continuous in the tested ankle position (gap ~0.00004 units).
- FAIL/FLAG: transition at stance-to-swing (duty=0.62, heelOff=15°, toe=4.2, ankle offset=1.6) had ankle position discontinuity ~1.17 figure units. This must be fixed or visually judged against figure scale before use; don't blindly copy gait preset.
- Knee inverse-kinematics function was inspected but not independently validated across unreachable targets or edge cases.

The original upstream gait remains a flagged reference. The repaired prototype passed the numerical continuity tests above but remains visually unapproved. Do not treat it as production-ready.

## Motion integration rules

1. **Absolute timeline:** derive every pose from scene time or normalized phase. No frame-count-only state for one-shot motions.
2. **Hierarchy:** animate pivots (shoulder/elbow, hip/knee, hinge) with parent transforms; keep child geometry attached.
3. **Contact coupling:** during grasp/lift, object position must be computed from the hand anchor while grasp is active, not independently keyframed. A previous visual prototype did not implement this correctly and is not approved.
4. **Action phases:** approach → contact → grasp/couple → lift/hold → release. State boundaries need visible, continuous contact.
5. **No loop filler:** a cycle is permitted only while its action is contextually ongoing; do not repeat it to stretch narration.
6. **Test before adding:** boundary continuity, no NaN/Inf, deterministic random seeds, frame sampling, 30/60fps behavior, and visual inspection of representative frames.

## Renderer compatibility
These equations and formulas were tested in a standalone Node numerical harness—not executed in FARACHI's browser render pipeline. They are implementation guidance only. The previous browser attempt was blocked by the environment's browser policy. Before adopting any technique into a production scene, test it in the actual renderer.

## References reviewed
- Line-Art Animation gait/motion sources: https://github.com/JDhruv14/line-art-animation (lib/gait.ts, lib/motion.ts)
- Rossark Motion method: https://github.com/rossark0/rossark-motion-skill (MOTION.md)
- Art & Motion clip engine: https://github.com/Hostlife22/art-motion (scripts/engine/clip.js)

Reviewed source code is inspiration/reference, not tested as a direct package dependency or copied wholesale.

## Test record
Initial diagnostic harness: min-jerk easing, damped spring at three timesteps/four parameter pairs, and selected gait properties. The harness returns a diagnostic report; gait boundary and stride deviation are known flags, not approved results. See `tests/animation-implementation/test_motion.js`.


## Hand–object contact coupling — PASS (standalone prototype, numerical + visual inspection)

A small 2D Pillow prototype was tested for a pickup sequence at 30 fps (78 frames / 2.6 s): approach → contact → grasp coupling → lift → hold → release.
- While grasp is active, object position is derived from the hand anchor with a fixed offset; maximum sampled offset error = 0.
- Hold phase remains stationary.
- Coupling and release boundaries were sampled immediately before/after: coupling gap = 0; release gap ≈ 5e-10 pixels.
- Release vertical displacement is monotonic in the tested interval.
- Representative frames were visually inspected in a contact sheet. This is a simple schematic prototype, not a full character animation or renderer integration.
- Limitations: no grip/finger pose, no collision physics, no realistic gravity curve, no FARACHI renderer integration. The release is an intentionally simplified quadratic drop.

Use the principle in real scenes: once the grasp state is active, compute the object's transform from the hand transform (local offset); on release, freeze the world transform and then animate the release independently. Sample state boundaries for positional jumps.


## FARACHI renderer integration — PASS (artifact review, limited scope)

GitHub Actions commit `ecd608000f579285abfa4cc584c740ceec22df6d` produced and uploaded the following real renderer outputs; all three workflows completed successfully and browser frame probe passed:
- Director final: 60.000 s, 1920×1080, 30 fps, H.264 + AAC.
- Spotlight test: 16.824 s, 1920×1080, 30 fps, H.264 + AAC; silent variant 16.833 s.
- Contact sheets from sampled frames were visually inspected. Multiple scene compositions/graphic elements appear, so sampled output is not one frame repeated. Style is still simplified flat 2D and some poses/scene beats hold.
- Quality Controller report: 95/100 heuristic, status `review_required`, 0 errors, 1 warning (`SCENE_FILE_MISSING`: audit could not find `phone-memory-explainer.html`). The 95 is not a visual quality score. Renderer completed despite that static-audit warning.
- Limitations: no full frame-by-frame review, no independent scientific or semantic validation, and no broad renderer reliability proof.

See `tests/animation-implementation/results-renderer-integration-review.json` for details.


## Weight shift + 2-link IK prototype — numerical PASS, visual FAIL

Tested 91 timestamps across a 3-second cycle at 30 fps (two legs each timestamp). The 2-link IK solver kept both segment lengths constant to floating-point tolerance (upper max error 7.11e-14, lower max error 8.53e-14); no unreachable sample occurred in the final parameter set. A rendered schematic contact sheet was visually inspected and rejected for production: leg crossings are awkward, support transfer is hard to read, and the character is still too schematic. Do not treat the numeric IK pass as a walk-cycle quality pass. Next iteration should change support-foot timing, knee bend orientation, center-of-mass travel, and torso/arm counterbalance.


## Weight shift + 2-link IK prototype — numerical PASS, visual FAIL

Tested 91 timestamps across a 3-second cycle at 30 fps (two legs each timestamp). The 2-link IK solver kept both segment lengths constant to floating-point tolerance (upper max error 7.11e-14, lower max error 8.53e-14); no unreachable sample occurred in the final parameter set. A rendered schematic contact sheet was visually inspected and rejected for production: leg crossings are awkward, support transfer is hard to read, and the character is still too schematic. Do not treat the numeric IK pass as a walk-cycle quality pass. Next iteration should change support-foot timing, knee bend orientation, center-of-mass travel, and torso/arm counterbalance.


## Stance-foot locking — numerical PASS, visual FAIL (experimental)

A cleaned standalone numerical test was added for stance-phase world-space ankle locking, 2-link segment lengths, unreachable targets, and cycle wrap continuity. At 30 fps over a 3-second cycle (91 samples), the final test measured:
- unreachable targets: 0
- maximum upper-segment length error: 9.95e-14
- maximum lower-segment length error: 1.14e-13
- stance-foot world-X variation: 2.27e-13
- cycle-wrap foot-position gap: 0
- numerical test: PASS

A contact sheet from the companion rendered prototype was visually inspected and rejected: the knees overlap awkwardly and the character reads as crouching rather than walking. **Do not integrate or call this a production walk cycle.** The visual prototype uses simple flat shapes; the numerical test proves only the listed constraints. Files: `tests/animation-implementation/test_stance_lock_numeric.py` and `tests/animation-implementation/results-stance-lock.json`.

## Adapter-first policy (corrective architecture decision)

**Do not recreate motion algorithms from scratch when an upstream skill/library already contains a usable implementation.** Numerical toy prototypes (Pillow stick figures, hand-written IK, etc.) may only be diagnostic; they are not the path toward production animation and should not be promoted as substitutes for upstream work.

FARACHI renderer contract, confirmed from `render.js`:
- HTML scene is rendered in Playwright at 1920×1080.
- scene must set `window.ready = true` after assets/timeline data load.
- scene must expose deterministic `window.setTime(t)`, rebuilding pose for absolute seconds; no reliance on prior frames.
- `timings.json` is read by render.js from the configured root.

### Preferred compatibility route
1. Select an upstream repository/skill and pin the source URL + commit/hash; inspect license and dependencies.
2. Preserve upstream implementation, names, math, and behavior. Do not copy just the idea and rewrite it as a new solver.
3. If upstream is TypeScript/module-based, first determine the smallest reliable browser build path (compile/vendor or package build). Do not silently hand-translate algorithms.
4. Create a narrow adapter that maps FARACHI timeline seconds to the skill's API and maps returned pose/data to scene transforms (SVG/Canvas/DOM). Adapter should not own animation mathematics.
5. Add a minimal test scene that calls the real upstream implementation through the adapter, using the existing `window.ready/window.setTime` interface.
6. Run FARACHI's actual renderer; inspect sampled frames/contact sheet and measure required properties. A numeric unit test alone is insufficient.
7. Record source provenance, license, dependency/build details, adapter contract, test outputs, visual review, and known gaps. Only promote after renderer integration and visual acceptance.

### Existing upstream references — keep source-native
- `line-art-animation`: `lib/gait.ts` and `lib/motion.ts` are source references for gait and motion helpers. They have been read; no FARACHI adapter exists yet.
- `rossark-motion-skill`: `MOTION.md` is a design/recipe skill; it should be translated into scene choreography instructions, not mistaken for executable animation code.
- `art-motion`: `scripts/engine/clip.js` has a clip/cue grammar and Canvas runtime. Treat it as a possible runtime/adapter candidate, not a proven FARACHI-compatible drop-in.

### Status
This is an architecture correction and documented policy, not a completed adapter. The previously added custom gait prototypes remain diagnostic and visually rejected. Next work is to test upstream source through a thin compatibility wrapper in the real renderer, starting with the line-art gait implementation; do not make a replacement gait solver.
