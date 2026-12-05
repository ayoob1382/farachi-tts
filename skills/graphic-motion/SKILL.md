# Flat & Line-Art Motion

Design motion for graphic objects, not character acting. Use shape reveals, draw-on strokes, shape transformations, spatial alignment/grouping, emphasis accents, diagram builds, and data changes.

For each element record ID, start/end state, anchor, start time, duration, easing, overlap, and hold. Stagger only to clarify reading order. Keep paths simple and prevent collisions. Preserve object identity across transitions where possible.

Avoid arbitrary bouncing, constant floating, random drift, repeated zooms, and identical entrances in every scene. Every frame must be a deterministic function of absolute timeline time. Leave enough hold time to understand the result. Use cuts or purposeful shape/line transitions; avoid generic crossfades in every scene.
