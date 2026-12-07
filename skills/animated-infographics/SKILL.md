---
name: farachi-animated-infographics
description: Compose animated educational infographics and data-driven charts with exact values, readable labels, progressive disclosure, and deterministic timing.
---

# FARACHI Animated Infographics & Charts

## Choose the right form
- Use an infographic when several related facts support one central insight.
- Use a chart when quantitative comparison, change over time, distribution, or ranking is the main message.
- Use a diagram when relationships or process structure matter more than numeric scale.
Do not turn every scene into a dashboard.

## Workflow
1. Verify every value, unit, date, and category against the research dossier.
2. Write the one-sentence takeaway before choosing the chart form.
3. Select the simplest chart that makes the takeaway visible.
4. Design and check the static composition before adding motion.
5. Reveal title/claim, then the most important data, then supporting values and annotations.
6. Animate the data values and their visual encodings together. A bar's displayed number must match its height at every sampled frame.
7. Add labels, units, source notes, and caveats where needed. Do not hide uncertainty or distort axes.
8. Hold the final chart long enough to read.

## Visual rules
- One central insight per infographic; normally 3–5 supporting points.
- Reveal one key number at a time. Avoid multiple competing counters.
- Use stable scales and clear baselines. Do not truncate axes deceptively.
- Keep exact final values; round only according to a documented display rule.
- Use tabular numerals or fixed-width number areas to prevent layout jitter.
- Use consistent semantic colors, with shape/label cues so meaning is not color-only.
- Keep chart labels and units readable at phone size.
- Avoid decorative 3D, perspective distortion, and excessive gridlines.

## Timing and deterministic rendering
All positions, sizes, counters, labels, and reveals must be functions of absolute time/frame. Do not rely on CSS transition clocks, requestAnimationFrame state, Date.now, timers, or accumulated physics in the final render path.
Progressively reveal series or categories; hold key comparisons and the final takeaway.

## Output
Provide chart/infographic type, sourced data, takeaway, axes/units, exact displayed values, reveal order, timing, and required source attribution.

## QA
Verify numerical correctness at start, midpoint, transition, and final frames. Check axis honesty, labels, safe areas, font rendering, and exact final values.
