# Prompt 01 — Neural Network as a Botanical Garden

## Topic
**The Anatomy of a Neural Network** — reimagined as a living botanical illustration. A visual metaphor that recasts layers, neurons, weights, and activations as roots, stems, leaves, and blossoms in the style of a 19th-century scientific botanical plate.

## Creative Direction
Create a **single, poster-quality illustration** that treats a feedforward neural network as if it were a plant specimen catalogued by a naturalist. The piece should feel like it was clipped from an antique encyclopedia — precise, hand-drawn, scientifically annotated — while secretly being a rigorous diagram of how deep learning works.

The goal is a graphic that looks beautiful enough to frame, but is technically accurate enough that an ML engineer nods in recognition.

## Visual Style

- **Aesthetic**: Victorian botanical plate meets modern infographic. Think Ernst Haeckel's *Kunstformen der Natur* crossed with a Distill.pub diagram.
- **Color palette**: Aged parchment background (`#F4ECD8`), ink-wash black (`#1A1A1A`), muted botanical greens (`#5A7A4A`, `#8BA577`), a single accent of oxidized copper/teal (`#2F6E6A`) for signal flow, and a touch of faded rose (`#B87C7C`) for activations.
- **Line work**: Fine cross-hatching and stippling. Confident contour lines. No digital gradients — everything should read as if etched or engraved.
- **Typography**: Serif headings (Playfair, Cormorant, or EB Garamond). Italic Latin-style labels. A handwritten cursive for margin notes, as if added by the naturalist.

## Composition

1. **The Plant (center)** — A single stylized plant growing from left to right across the page.
   - **Roots** = input layer. Each root tapers into a labeled feature (e.g., `pixel_intensity`, `edge_gradient`, `hue_channel`).
   - **Stem segments** = hidden layers. Each segment is a different thickness, with small leaf-nodes branching off — each leaf is a neuron.
   - **Leaf veins** = weighted connections. Thicker veins = higher weights. Some veins glow faintly with the copper/teal accent to show active signal paths.
   - **Blossoms** = output layer. Each flower is a class probability; the most "activated" bloom is fully open, others are buds.
2. **Margin annotations** — Handwritten-style notes in the borders pointing to anatomical features:
   - "Fig. A — *Perceptronum vulgaris* (the common neuron)"
   - "Note the dendritic weighting — cf. ReLU in *Fig. C*"
   - Tiny inset diagrams showing a single neuron as a cross-section of a stem.
3. **Bottom cartouche** — An ornate ribbon banner with the title *"Rete Neuralis — A Field Guide to Artificial Cognition"*, the date *"MMXXVI"*, and a small signature glyph.
4. **Corner details** — A compass rose in one corner labeled with **forward pass** / **backpropagation** directions. In the opposite corner, a small legend explaining the color coding.

## Technical Accuracy Requirements
The illustration must correctly convey:
- Exactly **3 hidden layers** with decreasing width (e.g., 8 → 5 → 3 neurons).
- **Fully connected** edges between adjacent layers (every leaf vein connects to every leaf in the next segment).
- A clear **direction of information flow** (left-to-right = forward; a subtle dotted retrograde path = gradient flow).
- One neuron visibly "lit" per layer to suggest a traced activation path through the network.

## Output Specifications
- **Format**: 3:2 landscape, poster-ready (suggest 3000×2000px or vector equivalent).
- **Mood**: Scholarly, serene, slightly mysterious. It should invite close inspection.
- **What to avoid**: Neon colors, cyberpunk motifs, generic "AI brain with circuits" clichés, 3D renders, lens flares, any text that looks like Arial.

## Deliverable
A single polished image suitable for printing as an art poster or using as a hero illustration for a technical article about neural network fundamentals.
