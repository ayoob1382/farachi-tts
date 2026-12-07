---
name: farachi-diagram-animation
description: Build step-by-step explanatory diagrams with deterministic node, connector, label, process, and relationship animation.
---

# FARACHI Diagram Animation

## Core principle
Reveal relationships progressively so viewers understand the structure. A useful default order is nodes or objects → connectors or paths → labels and annotations, but change the order when the explanation demands it.

## Suitable visuals
Process flows, cause-and-effect maps, mechanisms, systems, timelines, sequences, comparisons, networks, and annotated objects.

## Workflow
1. Identify the relationship the viewer must understand.
2. Choose the simplest diagram type that communicates it.
3. Lay out the complete final diagram before animating; establish alignment and readable spacing.
4. Assign stable IDs to nodes, edges, labels, and highlights.
5. Define reveal order based on explanatory logic.
6. Animate line drawing, node appearance, object transformation, path traversal, and focus changes only where they communicate information.
7. Hold each completed stage long enough to understand it.
8. Transition to the next scene by reusing or transforming an existing visual when that preserves continuity.

## Motion grammar
- Nodes/objects: restrained scale or opacity/position reveal.
- Connectors: progressive draw-on or segment reveal.
- Flow: a moving marker only when direction or transfer is the concept.
- Labels: appear after the object they identify; keep concise.
- Focus: highlight the active node and lower contrast on unrelated nodes.
- Transformation: preserve object identity where possible so cause and result remain connected.

## Data correctness
Do not invent chart values, axes, proportions, or diagram relationships. Distinguish schematic illustration from quantitative scale. Label a diagram as illustrative when it is not data-proportional.

## Renderer compatibility
Use only primitives and animation features supported by the current FARACHI renderer. Do not introduce GSAP, D3, Remotion, or external libraries merely because an upstream example uses them. Translate the concept into the renderer's existing scene contract.

## QA
Inspect each reveal stage, connector endpoints, labels, overlap, clipping, and final composed state. Seek frames in arbitrary order to confirm deterministic output.
