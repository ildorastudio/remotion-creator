# Video Generation Workflow: From Idea to Rendered Video

> **Purpose.** A repeatable, end-to-end workflow that takes a raw idea (e.g. "make an LLM comparison video") and produces a finished Remotion video plus a separate transcript ready for external TTS (ElevenLabs, Play.ht, Azure, etc.).
>
> **Problem this solves.** On the LLM comparison video, the user had to prompt multiple times to get `doc/12_llm_comparison_video_prompt.md` and `doc/13_llm_comparison_synthesis_and_depth.md` into a usable shape, and then prompt again to generate `src/compositions/18-llm-comparison`. There was no single gate where requirements got locked, no standard scene-budget math tied to target duration, and no transcript artifact split cleanly from the visual storyboard. This doc fixes that.

---

## 1. Guiding Principles

1. **Clarify before creating.** Never generate scenes, code, or prose until the LLM has asked a fixed set of clarification questions and gotten answers. Ambiguity early multiplies work later.
2. **Docs are the contract.** Every stage produces a markdown artifact. The *next* stage reads that artifact as its sole input. No stage invents requirements from memory.
3. **One scene file, one transcript file.** Visuals and narration are siblings, not mixed. Transcript files are the input to your external TTS. Scene files are the input to Remotion code generation.
4. **Target duration is the budget.** A 10-minute video = 600 seconds = 18,000 frames at 30 fps. Every scene is a line item against that budget, and the budget cannot be exceeded without an explicit decision.
5. **Version-free content by default.** Avoid model version numbers, benchmark scores, and prices unless the brief explicitly calls for them — these age the video in weeks.
6. **Each artifact has a named owner and a "done" definition.** No stage is "done" until its checklist passes.

---

## 2. The Seven Stages

```
Stage 0: IDEA         → one-line user prompt
Stage 1: CLARIFY      → structured Q&A (LLM asks, user answers)
Stage 2: BRIEF        → doc/NN_brief.md               (locked requirements)
Stage 3: OUTLINE      → doc/NN_outline.md             (scene list + budget math)
Stage 4: STORYBOARD   → doc/NN_storyboard.md          (per-scene visuals + on-screen text)
Stage 5: TRANSCRIPT   → doc/NN_transcript.md + .txt   (TTS-ready narration only)
Stage 6: CODE         → src/compositions/NN-slug/     (Remotion composition)
Stage 7: RENDER       → out/NN-slug.mp4               (final video)
```

Each stage has (a) an input, (b) a required LLM behavior, (c) an artifact, (d) a "done" checklist.

---

## 3. Stage 0 — Idea

**Input:** one short user message ("LLM comparison video", "monthly team changelog", "product launch teaser for X").

**LLM behavior:** Do NOT start work. Transition immediately to Stage 1.

**Artifact:** none.

---

## 4. Stage 1 — Clarify (The Most Important Stage)

**Input:** the idea.

**LLM behavior:** Ask the user a fixed set of clarification questions, in order. Use the `AskUserQuestion` tool so the answers are structured, not buried in chat. Do not proceed to Stage 2 until every required question has an answer.

**The standard clarification question set:**

| # | Question | Why it matters | Type |
|---|---|---|---|
| 1 | What is the single sentence goal of this video? | Forces a thesis. Prevents "explainer about everything". | Free text, 1–2 sentences |
| 2 | Who is the target audience? | Drives vocabulary, pacing, and assumed knowledge. | Single choice: Beginner / Intermediate / Expert / Mixed |
| 3 | What is the target duration? | Sets the frame budget for every later stage. | Single choice: 30s / 60s / 3min / 5min / 10min / custom |
| 4 | What is the tone? | Drives voiceover wording and visual palette. | Single choice: Friendly & conversational / Professional & neutral / Energetic & punchy / Cinematic & dramatic |
| 5 | What topics / entities MUST be covered? | Hard requirement. The LLM must not silently drop any. | Free text list |
| 6 | What topics / entities MUST NOT be covered? | Prevents scope creep and keeps the video focused. | Free text list |
| 7 | Is this evergreen or time-bound? | Evergreen → ban version numbers, prices, benchmarks. Time-bound → include dated facts. | Single choice |
| 8 | Aspect ratio? | Needed before any composition is written. | Single choice: 16:9 landscape / 9:16 vertical / 1:1 square |
| 9 | Will narration be TTS (external), live human, or none? | Determines whether a transcript file is needed and how it should be formatted. | Single choice |
| 10 | Any brand, character, or narrative frame? | e.g. "a curious creator named Alex" — consistent frame = better video. | Free text, optional |
| 11 | Any existing references (past storyboards, style guides, competitor videos)? | Prevents re-inventing style. | File paths or links, optional |

**Done checklist for Stage 1:**

- [ ] All 11 questions answered (or explicitly skipped by the user).
- [ ] Answers saved verbatim into the brief file in Stage 2.
- [ ] No LLM assumptions have been written yet.

---

## 5. Stage 2 — Brief

**Input:** the answered questions from Stage 1.

**LLM behavior:** Write a short, unambiguous brief document. No scene work yet. The brief is the contract that locks requirements.

**Artifact:** `doc/NN_brief.md`

**Required sections:**

```
# <Video Title> — Production Brief

## 1. Goal (one sentence)
## 2. Audience
## 3. Tone & Voice
## 4. Duration Budget
   - Target: X minutes (Y seconds, Z frames at 30 fps)
## 5. Aspect Ratio & Format
## 6. Must Cover
## 7. Must NOT Cover
## 8. Evergreen Policy (yes/no + what is banned)
## 9. Narration Strategy (TTS / human / none)
## 10. Narrative Frame (character, arc, setting)
## 11. References
## 12. Out-of-Scope Decisions (explicit non-goals)
```

**Done checklist for Stage 2:**

- [ ] Brief reads in under 2 minutes.
- [ ] Every field from Stage 1 answered.
- [ ] User explicitly signs off ("approved, continue" or similar) before Stage 3.

---

## 6. Stage 3 — Outline (Scene List + Budget Math)

**Input:** the brief.

**LLM behavior:** Turn the brief into a scene list. Every scene gets a duration. The sum must equal the duration budget — neither over nor under. This stage is where most projects go wrong; catching the math here costs nothing.

**Artifact:** `doc/NN_outline.md`

**Required: the scene budget table.** For a 10-minute video at 30 fps (18,000 frames), a typical outline looks like this:

| # | Scene | Purpose | Duration | Frames | Running total |
|---|---|---|---|---|---|
| 1 | Hook | Grab attention, pose the question | 15s | 0–450 | 450 |
| 2 | Framework | Mental model the rest of the video uses | 25s | 450–1200 | 1200 |
| 3 | Body scene A | First main topic | 45s | 1200–2550 | 2550 |
| ... | ... | ... | ... | ... | ... |
| N | Conclusion | Recap + CTA | 20s | ... | 18000 |
| | **Total** | | **600s** | **18000** | |

**Pacing guidance (from the LLM comparison video, which came out well):**

- Hook: 10–15 seconds. Long enough to pose the question, short enough that the viewer doesn't leave.
- Framework / mental model: 15–25 seconds. Essential for comparison or explainer videos.
- Body scenes: 20–30 seconds for simple topics, 40–60 seconds for deep-dive topics.
- Transitions / recap beats: 3–5 seconds. Plan them; don't let them happen by accident.
- Conclusion: 10–20 seconds. One takeaway, one action.

**Rule of thumb for a 10-minute video:** 18–25 scenes. Fewer than 18 and the video drags; more than 25 and each scene is too thin to land.

**Done checklist for Stage 3:**

- [ ] Every scene has a purpose, duration, and frame range.
- [ ] Durations sum EXACTLY to the budget.
- [ ] User signs off before Stage 4.

---

## 7. Stage 4 — Storyboard (Visuals + On-Screen Text)

**Input:** the outline.

**LLM behavior:** Expand each scene in the outline into a storyboard entry. This file describes *what the viewer sees* — not what the narrator says. Narration lives in the transcript file (Stage 5). Keeping them separate is what prevents the "re-prompt five times" problem.

**Artifact:** `doc/NN_storyboard.md`

**Required per-scene block:**

```
### Scene N — <Title>
**Duration:** Xs | **Frames:** A–B

**Visual description:**
<1–3 sentences of what is on screen>

**Key visual elements:**
- Element 1 (what it looks like, where it sits, how it animates in)
- Element 2
- ...

**On-screen text:**
- `"Exact string that appears on screen"` (when it appears, how it animates)

**Data / props this scene needs:**
- e.g. list of providers, list of tiers, ladder labels

**Animation notes:**
- Specific timing, easing, or feel notes

**Asset needs:**
- Images, icons, fonts, colors — what Remotion will need to find in /public
```

**Done checklist for Stage 4:**

- [ ] Every scene from the outline has a storyboard block.
- [ ] All on-screen text strings are exact and final (these will be rendered pixel-perfect in code).
- [ ] Every asset required is either listed as "exists in /public/..." or flagged as "NEEDS TO BE CREATED".
- [ ] No narration text appears in this file.

---

## 8. Stage 5 — Transcript (TTS-Ready Narration)

**Input:** the storyboard.

**LLM behavior:** For each scene, write the voiceover. The transcript file is the sole input to your external TTS platform. Do not include stage directions or visual notes here — just speakable text.

**Artifact:** `doc/NN_transcript.md` + `doc/NN_transcript.txt`

**Why two files?**
- `.md` version is readable by humans, has scene headers, timing, and word counts.
- `.txt` version is clean plain text, one block of narration per line or per scene, pasteable into ElevenLabs / Play.ht / Azure without any cleanup.

**Required per-scene block in the `.md` file:**

```
### Scene N — <Title>
**Target duration:** Xs | **Word budget:** ~Y words (at ~150 wpm)

**Narration:**
> "<Voiceover text — no stage directions, no brackets, no emojis.
>  Written to be spoken. Short sentences. Natural rhythm.>"

**Word count:** Z words  |  **Estimated spoken duration:** Zs  |  **Fit:** ✅ / ⚠️
```

**Word-budget math (critical):**

- Conversational narration is ~150 words per minute → **2.5 words per second**.
- A 25-second scene → ~62 word narration budget.
- A 10-second scene → ~25 word narration budget.
- If estimated spoken duration is >110% of target, trim. If <80%, expand or add a visual beat.

**The `.txt` export format (pasteable into TTS):**

```
[Scene 1]
There are now dozens of AI tools to choose from — and new ones launch every few weeks...

[Scene 2]
Before picking a model, ask yourself three questions...
```

**Done checklist for Stage 5:**

- [ ] Every scene has narration (or is explicitly marked "no narration").
- [ ] Every scene's word count is within the ±10% target.
- [ ] The `.txt` file has no markdown, no emojis, no stage directions — just speakable sentences.
- [ ] Total spoken duration is within 5% of the video duration budget.

---

## 9. Stage 6 — Code (Remotion Composition)

**Input:** the storyboard + the transcript.

**LLM behavior:** Generate the Remotion composition. The structure should match the existing pattern in `src/compositions/18-llm-comparison/`:

```
src/compositions/NN-slug/
├── NN-slug.tsx     (or PascalCase component, e.g. LlmComparison.tsx)
├── data.ts         (all scene data, durations, TOTAL_FRAMES constant)
├── schema.ts       (Zod schema for props)
└── metadata.ts     (TemplateDefinition — title, description, duration, component)
```

**Required behavior:**

1. `data.ts` exports a `SCENES` array and a `TOTAL_FRAMES` constant computed from it. Durations must match the outline exactly.
2. `metadata.ts` uses `calculateDuration: () => TOTAL_FRAMES` so the video length stays in sync with data.
3. The component uses `<Sequence from={...} durationInFrames={...}>` per scene — no hard-coded frame numbers scattered across the tree.
4. On-screen text strings come from `data.ts`, not hard-coded in JSX. This makes localization and edits trivial.
5. Register the composition in `src/Root.tsx` (or wherever the registry lives).

**Done checklist for Stage 6:**

- [ ] `npm run build` or the equivalent type-check passes.
- [ ] Preview loads in the Remotion Studio and durations match the outline.
- [ ] Every on-screen text string in the storyboard is visible at the right frame.

---

## 10. Stage 7 — Render

**Input:** the composition.

**LLM behavior:** Run `render.py` (or the Remotion CLI equivalent) with the composition ID. Produce `out/NN-slug.mp4`. Attach the audio from TTS as a post-step, or import the audio file into Remotion via `<Audio>` and re-render.

**Done checklist for Stage 7:**

- [ ] mp4 file exists in `/out`.
- [ ] Duration of the mp4 matches the outline ±1 frame.
- [ ] If TTS audio was generated, it syncs to scene boundaries (test the first and last 3 scenes).

---

## 11. File Naming Convention

```
doc/<NN>_<slug>_brief.md
doc/<NN>_<slug>_outline.md
doc/<NN>_<slug>_storyboard.md
doc/<NN>_<slug>_transcript.md
doc/<NN>_<slug>_transcript.txt
src/compositions/<NN>-<slug>/
out/<NN>-<slug>.mp4
```

`NN` is a two-digit zero-padded sequence number. `slug` is lowercase-hyphenated.

Example: `14_product_launch_brief.md`, `src/compositions/19-product-launch/`, `out/19-product-launch.mp4`.

---

## 12. Prompts to Reuse (Copy-Paste)

### Kickoff prompt (Stage 0 → Stage 1)

```
I want to make a video about <topic>. Please follow the workflow in
doc/14_video_generation_workflow.md. Start at Stage 1 — ask me the
11 clarification questions using AskUserQuestion before writing anything.
```

### Promotion prompt (move from Stage N to Stage N+1)

```
Stage <N> is approved. Proceed to Stage <N+1> as defined in
doc/14_video_generation_workflow.md. Produce <artifact path>. Do not skip
the "done" checklist at the end.
```

### Revision prompt (fix one stage without redoing later ones)

```
Revise only <artifact path>. Constraints: keep the durations in
doc/NN_outline.md unchanged. Do not touch the transcript or code.
```

---

## 13. Retrospective — What Went Wrong on the LLM Comparison Video

For context on why this workflow exists:

| Symptom | Root cause | How this workflow prevents it |
|---|---|---|
| Had to prompt multiple times to get `12_llm_comparison_video_prompt.md` right | No structured clarification stage — requirements emerged mid-draft | Stage 1 forces all requirements up front via `AskUserQuestion` |
| Storyboard and narration were mixed in the same file | No separation of concerns | Stage 4 (storyboard) and Stage 5 (transcript) are separate artifacts |
| Generating `src/compositions/18-llm-comparison` required another round of prompting | The storyboard wasn't code-ready — scene data wasn't structured | Stage 4 requires structured "Data / props this scene needs" and "Asset needs" blocks |
| No clean transcript for external TTS | Narration was buried in tables and bullets | Stage 5 produces both a human-readable `.md` and a paste-ready `.txt` |
| Total video length drifted from intent | No budget math anywhere | Stage 3 requires frame-exact scene budgeting |

---

## 14. Quick Reference — The 10-Minute Video Math

```
Duration target:  10 minutes
Seconds:          600
Frames (30 fps):  18,000
Words (150 wpm):  ~1500 words of narration total
Typical scenes:   18–25
Average scene:    25–35 seconds, ~60–85 words narration each
Hook:             10–15s at the front
Conclusion:       10–20s at the back
```
