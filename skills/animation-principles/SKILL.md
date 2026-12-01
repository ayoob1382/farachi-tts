---
name: animation-principles
description: Animation fundamentals for expressive, believable, readable motion of characters, objects, and scene elements. Use when a video needs acting, movement, transformations, physical interaction, or continuous action rather than only graphic transitions.
---

# Animation Principles (FARACHI)

## Animation is the broader discipline
Animation means creating the illusion of action, life, change, and cause/effect over time. Motion graphics is one branch/use of animation focused primarily on designed graphic elements (type, shapes, charts, layouts, symbols, and visual systems). Do not use motion-design-only recipes when the scene calls for acting, character performance, object interaction, or physical movement.

## Select the right animation type for each beat
- **Character animation:** body mechanics, acting, facial expression, poses, gesture, locomotion, interaction.
- **Object/mechanical animation:** weight, pivot, rotation, constraints, contact, cause-and-effect, mechanisms.
- **Scene/world animation:** environmental action, moving props, weather, layered depth, camera/space.
- **Motion graphics:** typography, shapes, diagrams, data, graphic transitions; use when explaining abstract concepts or structuring information.
- **Hybrid:** combine only where the visual idea benefits; graphic elements can support a character-led action, not replace it.

## Principles to apply when useful (not a checklist)
- Pose and silhouette clarity / staging.
- Anticipation and preparation.
- Squash and stretch only when style/weight supports it.
- Timing and spacing; acceleration/deceleration.
- Arcs and purposeful paths.
- Follow-through and overlapping action.
- Secondary action that reinforces the main action.
- Weight, balance, contact, friction, and believable consequences.
- Exaggeration for readability, not random distortion.
- Appeal and visual clarity.

## Plan performance before implementation
For every action, identify:
1. Intent/emotion/goal.
2. Starting pose or state.
3. Preparation (if needed).
4. Main action and its path.
5. Reaction / consequence.
6. Settle or follow-through.
7. Continuity to the next beat.

Write pose/state descriptions and timing, not vague directions such as "move naturally."

## Choose tools based on the actual task
Find existing libraries, rigs, authored skills, examples, or animation systems first. Inspect source, license, dependencies, and integration interface. Prefer adapting the upstream implementation to FARACHI's renderer over rewriting algorithms. Keep adapters thin and responsible only for time/API mapping and rendering data. Custom toy simulations are diagnostic only and never presumed production quality.

## Review
Inspect motion sequences, not only still frames. Verify silhouette, arcs, weight, contacts, acting intent, timing, spacing, continuity, visual readability at phone scale, and deterministic absolute-time rendering. A render completing or numerical test passing is not visual approval.
