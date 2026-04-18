# <VIDEO TITLE> — Storyboard
<!-- Stage 4 template. See doc/14_video_generation_workflow.md §7 for per-scene block format. -->
<!-- Usage: copy this file to doc/NN_<slug>_storyboard.md and fill in one block per scene. -->
<!-- IMPORTANT: This file describes what the VIEWER SEES. No narration here — narration goes in _transcript.md. -->

**Source outline:** `doc/<NN>_<slug>_outline.md`

---

### Scene 1 — Hook
**Duration:** <X>s | **Frames:** 0–<F>

**Visual description:**
<1–3 sentences describing what is on screen — background, layout, dominant element.>

**Key visual elements:**
- <Element name> — <appearance, position, animation-in behavior>
- <Element name> — <appearance, position, animation-in behavior>

**On-screen text:**
- `"<Exact string>"` — appears at frame <F>, <fade/slide/scale> in

**Data / props this scene needs:**
- <e.g. list of items, chart data, icon names>

**Animation notes:**
- <Timing, easing, or feel notes specific to this scene>

**Asset needs:**
- <Image/icon/font — either "exists in /public/..." or "NEEDS TO BE CREATED">

---

### Scene 2 — <Title>
**Duration:** <X>s | **Frames:** <A>–<B>

**Visual description:**
<1–3 sentences.>

**Key visual elements:**
- <Element>
- <Element>

**On-screen text:**
- `"<Exact string>"`

**Data / props this scene needs:**
- <Data requirement>

**Animation notes:**
- <Animation note>

**Asset needs:**
- <Asset>

---

<!-- Repeat the block above for every scene in the outline. -->

## Done Checklist
- [ ] Every scene from the outline has a storyboard block.
- [ ] All on-screen text strings are exact and final.
- [ ] Every required asset is listed as existing in /public/ or flagged as NEEDS TO BE CREATED.
- [ ] No narration text appears in this file.
