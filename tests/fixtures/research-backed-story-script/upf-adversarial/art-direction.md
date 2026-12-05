# FARACHI Art Direction Handoff — UPF Explainer
Version: 1.0
Input: approved research-backed script v1 (90s, Persian)
Status: DESIGN HANDOFF ONLY — not rendered or visually approved

## Visual thesis
A single food-label system is progressively dismantled into three separate explanatory tracks: (1) formulation/nutrient composition, (2) eating behaviour and energy intake, and (3) processing category. The film begins with a false binary, introduces evidence in chronological order, then resolves the argument by separating these three tracks. The label is the recurring visual object; its meaning changes rather than the same animation being replayed.

## Format gate
The approved script and shotlist specify 9:16. The inspected `render.js` currently creates every Playwright page at **1920×1080** and does not expose width/height flags. Therefore a true 9:16 export is **blocked by the current renderer contract**. Do not silently render this as 16:9 or crop it. Either add and test explicit output dimensions in a separate renderer change, or approve a 16:9 adaptation before implementation. This handoff preserves 9:16.

## Art direction
- Canvas target: 1080×1920, 30 fps, 90 seconds.
- Background: warm off-white `#F6F3EC`; primary ink: deep blue-black `#17232D`.
- Semantic accents: teal `#2A9D8F` for lower-processed / evidence path; muted orange `#E58B45` for UPF path; mustard `#E2BD58` for uncertainty / annotation. Never encode meaning by color alone.
- Stroke system at 1080×1920: primary 5 px, secondary 3 px, detail 2 px; rounded caps/joins. Scale proportionally if canvas changes.
- Typography: Vazirmatn (or verified Persian-capable fallback), RTL and right-aligned for Persian. Keep labels short; body text remains narration-led. No paragraph-sized on-screen captions.
- Shape language: paired rounded trays, simple package silhouettes, line charts, measured bars, magnifier, ruler, split-label cards, arrows and brackets. Flat fills carry hierarchy; line art explains relationships.
- Layout: one focal point per shot; safe margins 8% left/right and 7% top/bottom; never place critical labels near the bottom UI zone.
- Motion: deterministic absolute-time animation; deliberate draw-on lines, measured bar growth, label splits, restrained 10–18 px positional shifts, and purposeful cuts. No idle float, random drift, arbitrary bounce, or generic fade-in on every shot.
- Sound: retain approved narration and existing audio workflow; add only subtle, distinct punctuation sounds if available. No music/SFX decisions are part of this visual handoff.

## Shot-by-shot direction

### S01 · 00:00–00:03 · False binary / hook
Two clean package silhouettes enter from opposite edges on separate horizontal tracks. Each carries a contradictory stamp. They stop before collision; the camera/scene holds on the gap. A thin bracket links both stamps to one question. Avoid literal danger symbols.
Motion: package slide-in with eased deceleration; stamp appears by short scale settle (no bounce); hard hold for the question.
On-screen text: «واقعاً خطرناکه؟»

### S02 · 00:03–00:13 · Association is not causation
A single line chart grows from left to right. A second thin connector tries to join the chart to a cause icon, then is interrupted by a clear not-equal sign. Keep the chart abstract: do not invent an effect size or axis labels.
Motion: axis draw-on → line reveal → connector draws → ≠ marker cuts in. Hold the distinction long enough to read.
On-screen text: «ارتباط ≠ علت»

### S03 · 00:13–00:23 · Hall 2019 / overeating pathway
Two trays are presented side by side with matched “offered energy” bars. A second “eaten” measure grows farther on the UPF side. A small balance/weight marker moves upward only after the intake difference is visible. Label the study context; do not make the trays look like a literal food photograph.
Motion: paired trays align → equal offered bars fill → consumed bars diverge → weight marker moves.
On-screen text: «۲۰ نفر · ۲ هفته» and a small qualifier «انرژی ارائه‌شده مشابه»

### S04 · 00:23–00:33 · Mechanism vs independent effect
The previous shot’s intake bar becomes a horizontal causal chain: food pattern → more eaten → more energy. A second parallel path appears but ends in a question mark before reaching the outcome. This is the conceptual hinge: show one supported pathway and one unresolved pathway.
Motion: chain segments draw sequentially; question path draws only halfway and stops. Hold.
On-screen text: «پرخوری یک مسیر است»

### S05 · 00:33–00:45 · UK 2025 / two diets
A clean paired line chart replaces the chain. Both lines descend from the same start; the lower-processed line descends a little farther. Use no fabricated tick values; label only the study period and relative result. Keep both lines visually close enough not to exaggerate the difference.
Motion: shared baseline → both lines animate down together → lower-processed line continues slightly farther → 8-week label appears.
On-screen text: «هر دو کم کردند؛ یکی بیشتر» / «۸ هفته برای هر رژیم»

### S06 · 00:45–00:57 · Male trial / similar calorie target
Two plate icons sit under equal-length calorie bars. Under them, three small indicator cards (weight, LDL:HDL, hormone) shift differently; use neutral arrows/dots, not red alarm graphics. The point is “differences were reported,” not a definitive diagnosis.
Motion: equal bars lock into alignment → cards reveal one by one → split comparison remains on screen.
On-screen text: «کالری مشابه؛ نتایج متفاوت»

### S07 · 00:57–01:08 · Limitations / confounding
A magnifier moves over three composition tags: fibre, added sugar, saturated fat. A timeline ruler stops at three weeks. A sperm icon/infertility claim is not needed; instead, a bold claim card is visibly crossed out to avoid amplifying an unsupported fertility claim.
Motion: magnifier sweeps across tags → 3-week ruler draws → unsupported-claim card is struck through and exits.
On-screen text: «۳ هفته · فقط مردان جوان» and «نتیجه قطعی درباره ناباروری؟ نه»

### S08 · 01:08–01:18 · Classification problem
One large UPF label lands over several distinct package/food silhouettes. The label then unfolds into three clearly separated columns: formulation, eating behaviour, processing. The split is the key reveal and prepares the payoff.
Motion: label covers the group → short pause → label splits into three tracks with line-draw connectors.
On-screen text: «یک برچسب، غذاهای متفاوت»

### S09 · 01:18–01:30 · Balanced payoff
The three tracks remain independent but are arranged into one balanced system. A final statement appears in two beats: evidence is concerning; the independent contribution of processing is not fully isolated. End with a simple question mark and generous negative space.
Motion: three tracks align without merging → summary text reveals in two chunks → final question mark draws on → hold for the spoken question.
On-screen text: «شواهد نگران‌کننده‌اند؛ پاسخ هنوز کامل نیست»

## Continuity and QA rules
1. The recurring label must keep the same geometry, stroke, and anchor across S01, S08, and S09.
2. The orange/teal mapping must not imply moral judgment; it only distinguishes the two study arms/pathways.
3. No chart may show numeric values unless they are added from the source ledger and reviewed.
4. Every study card must retain its population and duration context; no extrapolation to all people or all packaged foods.
5. The final three tracks must be visually distinct, not merged into a single “UPF causes disease” arrow.
6. Each shot must visibly change the information state. No repeated short loop or same entrance animation across all scenes.
7. Test RTL, Persian font loading, text clipping, line weight, safe areas, and mobile-size legibility.
8. Render representative frames at shot boundaries and midpoints; inspect motion, not only stills.
9. Renderer validation must include arbitrary seek order and A→B→A deterministic frame equality.
10. Release gate: no publishable export until the 9:16 renderer dimension mismatch is resolved and audio is verified.

## Implementation boundary
This document is a creative/technical handoff. It does not claim that a scene HTML file, rendered video, audio mix, contact sheet, or visual review exists.
