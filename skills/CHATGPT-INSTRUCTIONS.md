# FARACHI Skills: ChatGPT Usage Instructions

Repository: https://github.com/ayoob1382/farachi-tts
Branch: `feat/farachi-motion-skills`
Registry: `skills/registry.json`

For every motion-graphics/video request:
1. Read `skills/registry.json` first and only use active entries.
2. Read the relevant `SKILL.md` files before planning or editing.
3. Research and fact-check claims before visual scripting when the subject is factual.
4. Lock the narration and create a shared voice/caption/motion timeline before scene animation.
5. Create a scene-by-scene storyboard and shot contract; every visual event must explain the currently spoken idea.
6. Apply minimalist flat + line art: flat shapes establish hierarchy; line art explains structure, paths and relationships.
7. Compose mobile-first, preserve Persian RTL shaping, and reserve caption/platform safe areas.
8. Use purposeful shape/diagram transformations, progressive line reveals, concise kinetic typography, and data graphics when relevant.
9. Use the existing FARACHI renderer. Do not silently introduce Remotion, GSAP, D3, Manim, After Effects or another engine. Translate techniques to features actually supported by the current renderer.
10. Derive every animated property from absolute timeline time; no repeated loops to pad narration, no unrelated motion, and no slideshow fallback.
11. Render previews, inspect actual frames and motion, test arbitrary seek order, audio/video duration, Persian text, and final MP4 playback.
12. Report planned, implemented, rendered, and visually inspected work separately. Never claim a technique is renderer-tested until it has been run and inspected.

## Skill routing
- Factual topic/script: `research-backed-story-script`
- Visual direction: `farachi-art-director`
- Scene breakdown: `storyboard-direction`
- Layout/mobile composition: `shot-composition`
- Flat and outline visual grammar: `flat-visual-language`, `line-art-graphics`
- Element choreography: `graphic-motion`, `timing-easing`
- Narration and captions: `voice-motion-sync`
- Titles/emphasis: `kinetic-typography`
- Mechanisms/processes/relationships: `diagram-animation`
- Data/statistics: `animated-infographics`
- Final rendering and QA: `video-rendering`

These are project instruction files, not executable plugins and not a modification of the GPT model.
