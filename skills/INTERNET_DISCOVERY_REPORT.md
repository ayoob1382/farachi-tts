# FARACHI Internet-wide animation & skill discovery — 2026-12-01

## Search scope and method
Batch discovery across the web, skill pack indexes/directories, tool-library indexes, project websites/docs and source repositories—not only GitHub. This is a broad first inventory, not a claim that the entire internet has been exhaustively crawled. These are candidates, not approved integrations.

## Collection hubs / multi-skill packs

### iart-ai/motion-skills — 56 skills / 19 installable packs
Hub: https://github.com/iart-ai/motion-skills
Browser: https://www.iart.ai/skills
README: https://github.com/iart-ai/motion-skills/blob/master/README.md
Packs cover TikTok/Shorts, text-message stories, YouTube, ecommerce/ad video, data animation, explainers, maps, web animation, motion-design craft, kinetic type, freelance workflow, WebGL, Manim/math, generative illustration, JS canvas animation, lower-thirds, B-roll and talking-head videos. MIT is stated by hub; review third-party licenses. Strong batch skill candidate for educational explainer/motion-graphics craft, not a character rig runtime.

### Hmzbo/animation-skills — bundled agent-skill monorepo
https://github.com/Hmzbo/animation-skills
Manim (math/physics/CS explainers), Motion Canvas (TS vector explainers/charts), Three.js (3D), wgpu shaders (GPU procedural). MIT listed; check per-skill notes. Coherent code-animation toolkit bundle.

### motif / CreateMotion resource index
https://createmotion.io/resources/
Index reports 257 repos, 160 agent skill collections, 1,026 skill files (figures at search time). Examples: Remotion agent skills (13); HyperFrames (HTML/CSS seekable MP4, 7 skills listed); Huashu Motion; Explainroo; pixel2motion; Lottie; Remotion, Motion Canvas, ManimGX, Manim; Motion, GSAP, Anime.js, React Spring and Lottie libraries. Treat it as discovery index, not quality certification.

### Awesome Motion Skills
https://github.com/iart-ai/awesome-motion-skills
Cross-pack index for short-form, explainers, web/UI, design/craft, 3D/WebGL, math, workflow and collections.

### Awesome AI Motion Graphics
https://github.com/benjoox/awesome-ai-motion-graphics
Frameworks/renderers, agent skills, prompt/reference collections, production workflows, audio/SFX, examples and video starters.

### Awesome UI Motion & Design Skills
https://github.com/romanticamaj/awesome-ui-motion-skills
Task-indexed map of UI motion/design skills/tools with source, license and agent readiness notes; secondary for FARACHI (stronger UI/web focus).

## Character animation / 2D rigging systems (priority for deeper comparison)

### OpenBone
Repo: https://github.com/UXCentury/open-bone
Site: https://openbone.io/
MIT according to project. 2D skeletal rigs, weighted meshes/deformation, IK, constraints, state machines, scripting, particles, sound/lip-sync, multiple browser/native runtimes and export. Canvas2D/WebGL browser runtime and headless Canvas/video export advertised. **Selected for first adapter test.** Upstream source confirms deterministic `seekAnimation(skeleton, animation, time)` and `CanvasRenderer.render`; these map to FARACHI's absolute-time scene contract. A thin browser bundle/adapter and real-renderer CI test have been added on the feature branch. CI execution and visual acceptance remain pending; this is not yet production-approved.

### Rigby2D
Site/docs: https://rigby2d.com/ ; https://rigby2d.com/docs/
Repo: https://github.com/jaisurya-dev-art/rigby2d
MIT/Apache-2.0 stated; public beta. Layered-art AutoRig, skeletal rig/meshes, IK/physics, lip-sync, dopesheet/graph editor, retargeting, multi-character film scenes/camera/audio, runtimes, MCP/CLI. **High-priority candidate** for film-oriented characters and scene/clip reuse. Beta risk; demo assets may have separate licenses; compatibility unproven.

### Osatura
https://github.com/chiuta/osatura
Rust vector rig/animation engine: bones, IK, skinning, deformers, state machines, CLI, browser studio, physics, deterministic JSON projects, pose fuzzing and perceptual/golden-frame QA; exports video, HTML, Lottie, glTF and more. **High-priority candidate** for scripted, reproducible animation. Verify current code/license/build/API.

### Fanimate
https://github.com/toonittmedia/fanimate
Public alpha, open-source 2D character animation app: vector drawing, bones, IK, Smart Bones/actions, frame-by-frame X-sheet/onion skin, lip-sync, import and video export. Reference/asset workflow candidate; desktop-first/alpha.

### Rivo
https://github.com/zin-ix/rivo
SVG/PNG/JPEG rig editor: bones, layer binding, mesh morphing, keyframes, JSON and posed-SVG export. Lightweight SVG rig candidate; runtime/integration requires inspection.

### IceBones
https://github.com/jwp72/icebones
Web 2D skeletal editor/runtime: bone hierarchies, skins, keyframes, TypeScript playback, Spine-compatible JSON superset and PixiJS integration. Candidate for thin JS integration; inspect seeking API/license.

### AnimStudio
https://github.com/Sheggyb/AnimStudio
Browser character animation studio for GLB characters, skeletons and animation packs (Mixamo/Quaternius); edit/export. AGPL-3.0 stated. 3D motion clip source candidate, likely not primary for 2D HTML; license obligations need review.

### 3D Animator Skill
https://github.com/studioigor/3d-animator-skill
Broad workflow skill: rigging, locomotion, clip retargeting, weight/impact performance, IK, look-at, hand/prop contacts, facial rigs, lip-sync, QA. Performance/locomotion reference; evaluate relevance without adopting a full 3D pipeline.

### Skeleton-rig
https://github.com/frycz/skeleton-rig
Standalone browser skeletal editor for SVG: hierarchy, keyframes, Canvas renderer, SVG export. Small transparent implementation to inspect, not validated.

## Video / animation engines and libraries (complementary, not character rigs)
- Motion Canvas — https://motioncanvas.io / https://github.com/motion-canvas/motion-canvas — TypeScript vector/code animation and explanatory video; MIT.
- Manim Community — https://github.com/ManimCommunity/manim — Python mathematics and explanatory animation; MIT.
- ManimGX — https://github.com/academa-labs/manimgx — agent-friendly math/3D animation engine; inspect bundled licenses.
- Remotion + Agent Skills — https://github.com/remotion-dev/remotion ; https://github.com/remotion-dev/skills — React video compositions and render workflow; skill license needs review.
- HyperFrames — https://github.com/heygen-com/hyperframes — HTML/CSS seekable motion to MP4, 7 skills/tools listed; Apache-2.0, pre-1.0; local render described as free.
- Three.js — https://threejs.org/ — 3D WebGL library, MIT.
- GSAP — https://gsap.com/ — DOM/SVG/canvas timelines; check current licensing for intended usage.
- Anime.js — https://animejs.com/ — DOM/SVG/object tween engine, MIT; not a rig or animation acting system.
- Motion — https://motion.dev/ — UI animation; MIT core, paid Motion+ separate.
- Lottie/dotLottie — https://airbnb.io/lottie-web/ ; https://dotlottie.io/ — authored motion playback, not character acting/animation direction.

## FARACHI shortlist and integration status
1. OpenBone: **selected for first integration**. Source API and MIT package licenses inspected; pinned adapter and test fixture committed. CI result/artifact review pending.
2. Rigby2D: character and film-oriented scenes, clips, retargeting, lipsync, camera/audio, scripting.
3. Osatura: deterministic scriptable rig engine plus QA.
4. iart-ai motion skills packs: specialist workflows for explainer, graphic, chart, web, typography, 3D.
5. Hmzbo animation skills: bundled Manim/Motion Canvas/Three.js/wgpu routes.
6. Motion Canvas or HyperFrames: potential video/timeline/composition layer.
7. Rivo / IceBones / skeleton-rig: compare as lighter SVG rig options rather than separately building multiple similar prototypes.
8. 3D Animator Skill: performance and body mechanics reference.

## Integration evidence and current status

### OpenBone — adapter implemented, validation pending
- Source revision inspected: `5e3424da6e721c21644acf56d7261d778d57b41b`.
- Runtime source confirms `seekAnimation` resets to setup pose, samples the selected animation, updates world transforms and replays particle state deterministically for the requested timestamp.
- Canvas renderer exposes `CanvasRenderer.render(skeleton, options)` and resolves textures by asset ID.
- Original upstream package code is consumed as npm packages (`@openbone/core`, `@openbone/runtime`, `@openbone/render-canvas` 0.4.13); no replacement IK/gait/interpolation/drawing algorithm was written.
- FARACHI adapter maps absolute seconds to upstream animation local time and draws with upstream CanvasRenderer. Fixture uses upstream Walker art/document with walk/jump/idle.
- Added browser test for decoded textures, visual frame changes, console errors and A→B→A pixel identity; CI workflow also invokes the actual FARACHI renderer, FFprobe, contact-sheet generation and QA.
- Added JPEG/WebP MIME support to the renderer's local asset server.
- Example art license was inspected: upstream `examples/assets/eleven/LICENSE.md` explicitly releases the example art under MIT.
- **Status:** source/API inspection PASS; implementation committed; CI not yet verified; visual quality NOT approved. Rig constraints beyond the sample, custom FARACHI character acting, Persian typography and voice sync are not covered.

## Batch evaluation plan (no isolated toy builds)
- Inspect upstream implementations, API docs, licenses and dependencies in grouped batches.
- Compare capabilities: acting/poses, locomotion, weight, contacts, object manipulation, IK, facial action, props, scene/camera, diagrams, typography, QA/export.
- Map candidates to FARACHI's contract: browser HTML scene, deterministic absolute-time seeking, readiness signal, and time-setting interface.
- Reuse upstream implementation, examples, rigs/clips and assets where license allows; adapters should only map time/API and output to scene. Do not start by rewriting gait/IK/physics.
- Shortlist complementary systems, then test a representative sequence as a team. Keep evidence, chosen/rejected/pending statuses and blockers in this single report.
- The inventory remains broader than the first selected adapter. OpenBone is the only candidate with source/API-level integration implemented so far; all other collections and engines remain pending batch inspection and comparison.

## Search sources
iart-ai motion-skills and skills browser; awesome-motion-skills; motif/CreateMotion resource index; awesome-ai-motion-graphics; awesome UI motion skills; project websites/docs and searches for OpenBone, Rigby2D, Osatura, Fanimate, Rivo, IceBones, AnimStudio, Skeleton-rig and 3D Animator Skill.
