# Prompt 02 — Transformer Attention as a Subway Map

## Topic
**Self-Attention Inside a Transformer** — visualized as a transit system map. Tokens become stations, attention heads become color-coded subway lines, and the flow of information through layers becomes the routes passengers travel.

## Creative Direction
Design a **transit/subway diagram poster** in the tradition of Harry Beck's 1933 London Underground map — but the "city" is a single sentence being processed by a multi-head attention mechanism. The result should be legible at a glance as a subway map, and reveal on closer inspection that it is a precise technical illustration of how attention routes meaning between words.

The piece should feel like something you'd see framed on the wall of an ML researcher's office: playful, iconic, but mathematically grounded.

## Visual Style

- **Aesthetic**: Mid-century modernist transit cartography. Clean geometric strokes at 0°, 45°, and 90°. Flat color. No gradients, no shadows, no textures.
- **Color palette**: Cream map background (`#F5F1E8`), deep navy grid (`#1B2A4E`), and **8 distinct attention-head line colors** drawn from classic transit maps:
  - Line 1 (Syntax): Signal red `#D0342C`
  - Line 2 (Coreference): Ocean blue `#0E6BA8`
  - Line 3 (Semantic): Forest green `#2E7D32`
  - Line 4 (Position): Mustard yellow `#E3A72F`
  - Line 5 (Entity): Violet `#7B3F9F`
  - Line 6 (Sentiment): Rose `#C94B6A`
  - Line 7 (Long-range): Teal `#00838F`
  - Line 8 (Noise / dropout): Dashed gray `#7A7A7A`
- **Typography**: A clean humanist sans-serif (Johnston, Gotham, Inter, or FF Transit). All caps for station names. Tabular numerals for layer depth indicators.

## Composition

1. **The sentence as a line of stations** — Across the horizontal midline, lay out a sample sentence as a sequence of station nodes. Suggested sentence: **"The cat that the dog chased slept."** Each word is a labeled station (circle with a ring).
2. **Attention lines (the network of routes)** — Eight colored lines arc above and below the sentence, connecting tokens that attend to one another. For example:
   - The red "Syntax" line runs `cat → slept` (subject–verb link) and `dog → chased`.
   - The blue "Coreference" line makes a long arc from `cat → that` and `that → chased`.
   - Thicker line segments indicate higher attention weights; thinner segments are near-zero attention.
3. **Interchange stations** — Where multiple attention heads converge on the same token, draw a larger "transfer hub" circle with concentric rings — these are the tokens carrying the most contextual information.
4. **Layer depth as vertical strata** — Stack **3 parallel sentence-rows** from bottom to top, labeled **Layer 1, Layer 6, Layer 12**. Show how attention patterns evolve: Layer 1 makes many short local hops, Layer 12 makes long-range abstract jumps.
5. **Legend (bottom-left)** — Styled like a transit map key. Lists all 8 attention heads with their informal "specialization" label (Syntax, Coreference, etc.) and a note: *"Specializations are illustrative — real heads are polysemantic."*
6. **Title cartouche (top)** — A bold header bar reading **"THE ATTENTION LINE"** with subtitle *"A Passenger's Guide to Self-Attention in a 12-Layer Transformer"*.
7. **Inset diagram (bottom-right)** — A small "you are here" style panel showing the Q·Kᵀ/√d_k · V equation rendered as a ticket-machine schematic.
8. **Scale/disclaimer (bottom-left corner)** — "Not to scale. Softmax-normalized." in small print, mimicking real transit map disclaimers.

## Technical Accuracy Requirements
- The shown attention patterns must reflect **real behaviors** observed in transformer probing research: early layers attend locally and positionally; middle layers handle syntax and coreference; deep layers do long-range semantic integration.
- The subject-verb link across the relative clause (`cat ... slept`) must be clearly shown as a long arc, since this is the canonical example of why attention beats RNNs.
- Layer progression must read bottom-to-top (input at bottom, output at top) to match standard transformer diagrams.

## Output Specifications
- **Format**: 16:10 landscape poster, 3200×2000px or scalable vector.
- **Mood**: Confident, didactic, iconic. Feels like infrastructure.
- **What to avoid**: Glowing nodes, 3D perspective, chatbot avatars, anything that looks like a generic "AI brain" stock image, speech bubbles, brain hemispheres.

## Deliverable
A single high-resolution transit-map-style illustration that teaches self-attention at a glance and rewards careful reading. Should work as both an educational poster in a classroom and a decorative piece in an office.
