# FARACHI Renderer & Animation Pipeline — Independent Claude Audit

**Purpose:** Give Claude the complete project context and ask for an evidence-based diagnosis of why FARACHI's generated animation/render tests have been poor or stuck. Do not assume the current implementation is correct. Do not merely patch symptoms.

**Repository:** https://github.com/ayoob1382/farachi-tts  
**Branch:** `feat/farachi-motion-skills`  
**Current skill registry:** `skills/registry.json` (12 registered skills, statuses currently draft)

## Instructions to Claude

You are acting as a senior animation-engineering and motion-graphics pipeline engineer. Please audit the repository's actual source code, test files, GitHub Actions workflows, dependencies, renderer, scene implementations, and skills before proposing changes.

### 1) Audit first — do not immediately rewrite
- Read the complete renderer and all code it calls (capture, frame timing, audio, composition, muxing, encoding, QA).
- Trace the end-to-end pipeline from input/storyboard/script → scene HTML/JS → audio generation/score → frame capture → frame sequencing → audio mux → encode → QA → artifact upload.
- Identify architecture, entry points, contracts, required globals/DOM selectors, timebase, frame dimensions, FPS, duration handling, and expected outputs.
- Inspect each failed/cancelled/in-progress workflow and their logs/step summaries where available. Distinguish known failures from hypotheses.
- Check the actual code against installed skill instructions. The skill documents are guidance, not proof that the implementation meets them.
- Create a concise dependency and environment inventory (Node, browser, FFmpeg/ffprobe, packages, fonts, OS assumptions).
- Find bugs, race conditions, path mismatches, deterministic-frame problems, unsafe or brittle assumptions, and missing checks. Avoid cosmetic changes unrelated to rendering.

### 2) Registered FARACHI skills (read all relevant SKILL.md files and manifests)
Registry: https://github.com/ayoob1382/farachi-tts/blob/feat/farachi-motion-skills/skills/registry.json

All 12 registered skill paths:
- Director/orchestrator: https://github.com/ayoob1382/farachi-tts/blob/feat/farachi-motion-skills/skills/farachi-animation-director/SKILL.md
- Motion Design: https://github.com/ayoob1382/farachi-tts/blob/feat/farachi-motion-skills/skills/motion-design/SKILL.md
- 2D Animation: https://github.com/ayoob1382/farachi-tts/blob/feat/farachi-motion-skills/skills/2d-animation/SKILL.md
- Kinetic Typography: https://github.com/ayoob1382/farachi-tts/blob/feat/farachi-motion-skills/skills/kinetic-typography/SKILL.md
- Animated Charts: https://github.com/ayoob1382/farachi-tts/blob/feat/farachi-motion-skills/skills/animated-charts/SKILL.md
- Infographics: https://github.com/ayoob1382/farachi-tts/blob/feat/farachi-motion-skills/skills/infographics/SKILL.md
- Storyboarding: https://github.com/ayoob1382/farachi-tts/blob/feat/farachi-motion-skills/skills/storyboarding/SKILL.md
- Composition: https://github.com/ayoob1382/farachi-tts/blob/feat/farachi-motion-skills/skills/composition/SKILL.md
- Timing & Easing: https://github.com/ayoob1382/farachi-tts/blob/feat/farachi-motion-skills/skills/timing-easing/SKILL.md
- Transitions: https://github.com/ayoob1382/farachi-tts/blob/feat/farachi-motion-skills/skills/transitions/SKILL.md
- Visual Effects: https://github.com/ayoob1382/farachi-tts/blob/feat/farachi-motion-skills/skills/visual-effects/SKILL.md
- Video Rendering: https://github.com/ayoob1382/farachi-tts/blob/feat/farachi-motion-skills/skills/video-rendering/SKILL.md

Each skill has a corresponding manifest at the same folder path, named `manifest.json`. Read the registry, all skill files, and manifests; do not rely solely on the descriptions here.

### 3) External motion-graphics skill (pinned submodule)
The repo contains a pinned submodule:
- Submodule directory: `skills/external-motion-graphics`
- Upstream repository: https://github.com/Mort1d/motion-graphics-skills
- Pinned revision: `7f0c3714dc81bea52644a5287c6350345009e579`
- Main skill document inside submodule: `skills/motion-graphics/SKILL.md` (nested under the submodule)
- Upstream skill is MIT-licensed; inspect its source and scripts at the exact pinned revision, not current upstream HEAD.
- This skill is browser-based HTML scene capture with deterministic frame rendering, FFmpeg/ffprobe, audio score checks, review sheets, and QA. It requires Node 22.4+; current workflow uses Node 24.

Pinned revision links:
- Repository: https://github.com/Mort1d/motion-graphics-skills/tree/7f0c3714dc81bea52644a5287c6350345009e579
- Skill file: https://github.com/Mort1d/motion-graphics-skills/blob/7f0c3714dc81bea52644a5287c6350345009e579/skills/motion-graphics/SKILL.md

### 4) Recent external-skill CI test history (verify fresh status; these details may have changed)
Workflow: `.github/workflows/farachi-external-motion-skill.yml`
Latest known workflow run: **46232638283**, commit `74f9b79ccc083e166da0dbbcdccaaf5fc1800f4c`, was **pending/queued** at last check:
https://github.com/ayoob1382/farachi-tts/actions/runs/46232638283

Previous run: **46232018335**, commit `fc6ab51b92a4d3c4d0b25d4b7c02e194eca365dd`, was **in progress and stuck** at “Verify browser, renderer and deterministic frames” (step 7); first six steps succeeded. Job ID was `141249701660`. Last known status:
https://github.com/ayoob138/farachi-tts/actions/runs/46232018335

The test workflow currently does:
1. Checkout with recursive submodules
2. Node 24
3. Install FFmpeg/ffprobe
4. Setup Chrome
5. Create Chrome wrapper adding `--disable-dev-shm-usage`, export `CHROME_PATH` and `REAL_CHROME`, and run a bounded 90s Chrome smoke test
6. Scaffold external skill demo
7. Run `capture.mjs doctor` and bounded 120s contact sheet capture at times 0, 6, 12
8. Generate demo score, run audio checks
9. Draft render with two jobs
10. Run QA report (currently allowed to continue on error because template demo copy can be flagged)
11. Upload render and review artifacts

Workflow file:
https://github.com/ayoob1382/farachi-tts/blob/feat/farachi-motion-skills/.github/workflows/farachi-external-motion-skill.yml

Prior known failures/changes:
- First: incorrect scaffold script path (fixed to nested `skills/motion-graphics/scripts/new-project.mjs`)
- Next: missing FFmpeg (explicit apt installation added)
- Later runs were cancelled while pushes/changes were being made
- Chrome/DevTools capture was suspected of hanging; this is NOT confirmed as the root cause yet
- A timeout, Chrome smoke test, wrapper, Node 24, and concurrency policy were added, but the newest run must be checked before claiming these fixed the problem.

### 5) Main quality complaints / symptoms from the human review
A separate 60-second animation test was judged very poor:
- Character/body anatomy was not assembled or proportioned correctly.
- Objects were positioned in ways that made the scene incoherent.
- Motion looked primitive/incorrect and did not convincingly act or interact.
- There was no convincing rig hierarchy, contact, weight, anticipation, or follow-through.
- A previous long test repeated essentially the same short animation instead of creating a real sequence of varied scenes.
- Another render was silent; the 60s test's Gemini TTS hit a 429 quota error (10/day quota reported), and audio failure should not be masked by silence.
- A later silent test did complete, but visual quality was unacceptable. Do not treat workflow success as animation quality success.

These are user observations. Validate the code and artifacts before concluding why they happened.

### 6) Audit and test matrix — run as much as feasible
Please implement a test plan with explicit PASS/FAIL/NOT RUN and evidence, not just a verbal review:

**Environment & dependencies**
- Node versions and package versions; compatibility
- Chrome path and launch; independent headless smoke test
- DevTools protocol connection; startup/shutdown cleanup; bounded timeouts
- FFmpeg and ffprobe availability/version
- Fonts, RTL/Persian support, external assets availability/offline behavior

**Scene and capture contract**
- Confirm scene readiness handshake and required API
- Frame capture at arbitrary timestamps and out-of-order timestamps
- Determinism: same timestamp rendered repeatedly produces same image (pixel diff or hash)
- No state accumulation, frame-dependent loops, race conditions, or random uncontrolled motion
- Verify captures at t=0, middle, end, scene boundaries, and exact duration
- JS exceptions, console errors, failed asset requests, blank/identical frames, frame bounds
- Test multiple aspect ratios/resolutions and at least 24/30/60 FPS where supported
- Check safe handling of duration/time values and missing configuration

**Audio & mux**
- Validate audio source existence, duration, codec/sample rate, channels
- Fail loudly when narration/music/SFX is required but missing or silent; never silently output a mute video as success
- Detect clipping, peak, loudness, unexpected gaps, audio-video duration mismatch
- Verify timeline alignment and end padding/trimming
- Test TTS quota/API failure behavior without exposing credentials

**Render & file integrity**
- Preview render before long/full render
- Verify frame count, frame rate, dimensions, duration, expected codec/container
- Test output exists, nonzero, decodable from beginning/middle/end, has both video/audio streams as required
- Ensure error propagation and exit codes; no fake success if subprocess fails
- CPU/memory parallelism, retries, temp files, clean cancellation
- Verify render uses correct files/paths and not stale output from previous runs

**Visual quality review (must not be confused with automated technical checks)**
- Generate a contact sheet from representative timestamps for every scene
- Inspect the actual images/video. Check readability, composition, visual change, story continuity, character anatomy/proportions, pivots, occlusion, interaction/contact, motion arcs and timing
- Use metrics only as supporting evidence; don't claim a high-quality animation from technical tests alone
- Score the user-facing animation with transparent criteria and describe the defects that remain
- For any character-based animation, first build a short 5–8 second isolated rig/acting test (character idle, anticipation, walk/foot contact, turn, reach/grasp, release, settle). No full minute until this works.

### 7) Required deliverables
Please produce:
1. **Root-cause report:** confirmed defects, probable causes, confidence, evidence (file/line or test logs)
2. **Architecture map:** pipeline flow and key files/components
3. **Risk list:** high/medium/low with why
4. **Reproducible test plan** and commands
5. **Test report:** PASS/FAIL/NOT RUN with actual output evidence
6. **Repair plan:** prioritized fixes; explain tradeoffs and why each addresses the cause
7. **Patch:** if you can edit the repository, implement fixes on a new branch or clearly isolated commit(s); avoid overwriting user's work and don't change unrelated parts. If unable to edit, provide a patch/diff that can be applied.
8. **Verification after repairs:** rerun tests, inspect contact sheets and final output; report exact remaining blockers honestly.
9. **No premature full video:** don't attempt another long polished video until a minimal deterministic scene, browser capture, audio, mux, and quality checks pass.

### 8) Constraints and priorities
- Prioritize correctness, reliability, real motion, and repeatable rendering over fancy effects.
- The project must eventually work within FARACHI's phone-friendly/low-manual-work approach, but the immediate debugging environment may be GitHub Actions/Linux CI.
- Don't add paid services, API keys, or dependencies unless justified and approved.
- Don't commit credentials or expose secrets in logs.
- No loops used to stretch a short clip into a long animation.
- Persian narration and on-screen Persian text must be RTL, readable, and accurately timed.
- Don't simply replace the current renderer with another library without a comparative test and migration plan.
- Keep the final explanation accessible to a non-programmer: summarize in plain Persian and point to the exact evidence.

### 9) Response format
Start with the top 3 likely root causes ranked, but label them **hypotheses** until proven.
Then show:
- what you inspected
- findings and evidence
- tests run and outcomes
- concrete patch/change list
- residual risks and next steps

Be candid. If a test cannot be run or artifact cannot be inspected, state so. A green CI status does not equal animation quality.
