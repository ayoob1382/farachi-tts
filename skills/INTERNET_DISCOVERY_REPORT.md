# FARACHI Skill Audit & Installation Report — 2026-12-08

## Objective
Build Persian educational motion graphics in the visual direction established for FARACHI: minimalist flat + line art, purposeful object/diagram motion, varied scenes, readable Persian typography, narration-led timing, and deterministic rendering through the existing renderer.

## Existing skill audit
The six skills previously listed in `skills/registry.json` were reviewed:
- Research-Backed Story Script — KEEP. Evidence ledger, counterevidence and claim audit are essential for science explainers.
- FARACHI Art Director — KEEP. Owns visual thesis, style consistency and creative review.
- Minimal Flat Visual Language — KEEP. Directly matches the chosen visual direction.
- Line Art Graphics — KEEP. Directly matches the chosen visual direction.
- Flat & Line-Art Motion — KEEP. Provides element-level choreography and absolute-time motion.
- FARACHI Video Rendering — KEEP. Preserves the existing renderer and defines deterministic QA.

No active skill was deleted: every skill in the previous registry had a distinct, relevant responsibility. The old broad animation/character/3D-oriented library had already been removed before this audit; no unused legacy skill directories were present in the active `skills/` tree.

## External discovery and selection
Reviewed public skill packs from iart-ai:
- explainer-video: selected storyboard, narration-led scene planning and caption-sync concepts; adapted to FARACHI's renderer instead of importing its Remotion-specific output contract.
- motion-art-direction / shot-composition: selected motion hierarchy, restraint, focal point, negative space and mobile-safe layout; composition adapted for Persian RTL.
- animation-principles: selected timing, easing, stagger, anticipation, follow-through and deterministic timeline principles.
- beat-sync-editing: selected timeline/transition/phrase-rhythm concepts, but subordinated music beat-sync to spoken narration. No mandatory beat cuts or speed ramps.
- kinetic-typography: selected phrase/word emphasis and reveal principles; explicitly adapted to Persian shaping, ZWNJ and RTL.
- diagram-animation: selected progressive disclosure of nodes, connectors and labels.
- animated-infographic / chart-animation: selected exact-value, chart honesty, progressive reveal and numeric verification principles.

Not installed as standalone FARACHI skills:
- Isometric and whiteboard animation: not part of the chosen flat + line-art style.
- After Effects and Remotion-specific implementation packs: incompatible with the requirement to preserve the existing renderer.
- JavaScript zero-asset character/film animation: conflicts with the desired graphic-led visual language and risks returning to character-animation/slideshow-like output.
- Manim: useful for dedicated mathematical derivations, but introduces a separate Python/LaTeX render stack and should be considered only as an optional future specialist pipeline, not a default dependency.

## New skills added
1. Storyboard Direction
2. Voice, Caption & Motion Synchronization
3. Timing & Easing
4. Kinetic Typography
5. Shot Composition
6. Diagram Animation
7. Animated Infographics & Charts

The new skills are renderer-agnostic guidance. Remotion/GSAP/D3 examples from upstream sources were not copied as runtime dependencies. All implementation must use the current FARACHI scene contract, absolute timeline time, and verified local assets/fonts.

## Registry
Updated `skills/registry.json` to version 2.1.0. The active library now contains 13 skills.

## Important limits
This is a documentation/skill-library integration, not proof that the renderer implements every technique. No video-render test or visual-quality pass is claimed by this report. Each skill must be exercised against the real renderer before its technique is considered production-verified.
