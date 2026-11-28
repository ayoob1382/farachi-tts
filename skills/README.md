# FARACHI Motion Skills

This directory contains original, project-specific skill guides for the FARACHI video workflow.

## Important
These are instruction files, not executable plugins and not a global installation into ChatGPT. They can be read by ChatGPT through the connected GitHub repository or included in a ChatGPT Project/custom instructions workflow. Availability in unrelated chats is not automatic.

## Skill set
- [FARACHI Animation Director](./farachi-animation-director/SKILL.md) — central director and orchestrator; use before planning a complete video.
- [Motion Design](./motion-design/SKILL.md)
- [2D Animation](./2d-animation/SKILL.md)
- [Kinetic Typography](./kinetic-typography/SKILL.md)
- [Animated Charts](./animated-charts/SKILL.md)
- [Infographics](./infographics/SKILL.md)
- [Storyboarding](./storyboarding/SKILL.md)
- [Composition](./composition/SKILL.md)
- [Timing & Easing](./timing-easing/SKILL.md)
- [Transitions](./transitions/SKILL.md)
- [Visual Effects](./visual-effects/SKILL.md)
- [Video Rendering](./video-rendering/SKILL.md)

## Use
Read the relevant `SKILL.md` before planning or implementing that part of a video. For a full production, start with FARACHI Animation Director. It directs Storyboarding, Motion Design, Composition, Timing & Easing, Transitions, Video Rendering, and the scene-specific skills as needed. Use Video Rendering for final implementation and validation.


## FARACHI Core

The first executable Core implementation lives in [`farachi_core/`](../farachi_core/README.md). It validates project briefs and timing files, reads this skill registry, and produces a deterministic skill execution plan. It does not execute AI skills or replace the existing renderer.

## Installed external skill (experimental)

- [Motion Graphics — Mort1d](./external-motion-graphics/skills/motion-graphics/SKILL.md) is installed as a pinned Git submodule, not rewritten as a FARACHI-authored skill.
- Upstream: https://github.com/Mort1d/motion-graphics-skills
- Pinned upstream commit: `7f0c3714dc81bea52644a5287c6350345009e579` (version 1.4.1)
- License: MIT (the bundled fonts retain their separate OFL license).
- This skill uses its own deterministic HTML/Chrome/FFmpeg renderer and its own quality checks. It is deliberately tested separately from FARACHI's existing renderer so results can be compared fairly.
- Test workflow: [farachi-external-motion-skill.yml](../.github/workflows/farachi-external-motion-skill.yml). It checks out the submodule, installs the required runtime tools, runs the skill's demo, and uploads the MP4/contact sheets as an artifact.
- Runtime prerequisites: Node.js 22.4+, FFmpeg/FFprobe, and Chrome/Chromium. The skill is available in the repository at `skills/external-motion-graphics/`; it is not installed globally into ChatGPT.
