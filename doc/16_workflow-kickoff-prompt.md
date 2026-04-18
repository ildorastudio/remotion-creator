# Workflow Kickoff Prompt
<!-- Phase 4 artifact. See doc/15_workflow_implementation_plan.md §3 Phase 4. -->
<!-- This doc packages the idea-to-video workflow into copy-paste prompts. -->
<!-- It references doc/14_video_generation_workflow.md as the authoritative spec — it does NOT duplicate workflow content. -->

---

## How to Use This Document

1. Copy the **Kickoff Prompt** below into a new conversation.
2. Replace `<TOPIC>` with your video idea (one sentence is enough).
3. The AI will ask you the 11 clarification questions before writing anything.
4. Use the **Stage Transition Prompts** to move from one stage to the next after you review and approve each artifact.
5. Use the **Revision Prompt** if you need to fix one stage without re-doing later ones.

You do not need prior knowledge of the repo to use these prompts — each one is self-contained.

---

## Kickoff Prompt (Stage 0 → Stage 1)

Copy everything inside the code block and paste it as your first message in a new conversation:

```
I want to make a video about <TOPIC>.

Please follow the workflow defined in doc/14_video_generation_workflow.md exactly.

Start at Stage 1 — Clarify. Ask me the 11 clarification questions below, one at a time (or as a grouped list), using the AskUserQuestion tool so answers are structured. Do NOT write any scenes, prose, or code until every question has an answer.

The 11 clarification questions:
1. What is the single sentence goal of this video? (1–2 sentences)
2. Who is the target audience? (Beginner / Intermediate / Expert / Mixed)
3. What is the target duration? (30s / 60s / 3min / 5min / 10min / custom)
4. What is the tone? (Friendly & conversational / Professional & neutral / Energetic & punchy / Cinematic & dramatic)
5. What topics or entities MUST be covered? (list)
6. What topics or entities MUST NOT be covered? (list)
7. Is this evergreen or time-bound? (Evergreen / Time-bound)
8. Aspect ratio? (16:9 landscape / 9:16 vertical / 1:1 square)
9. Will narration be TTS (external), live human, or none?
10. Any brand, character, or narrative frame? (optional)
11. Any existing references — past storyboards, style guides, competitor videos? (file paths or links, optional)

Do not proceed to Stage 2 until all 11 have answers.
```

---

## Stage Transition Prompts

Use these after you review and approve each stage's artifact.

### Stage 1 → Stage 2 (Brief)

```
Stage 1 is approved. Proceed to Stage 2 as defined in doc/14_video_generation_workflow.md.

Produce: doc/<NN>_<slug>_brief.md

Run the Stage 2 done checklist at the end. Do not begin Stage 3 until I explicitly approve the brief.
```

### Stage 2 → Stage 3 (Outline)

```
The brief at doc/<NN>_<slug>_brief.md is approved. Proceed to Stage 3 as defined in doc/14_video_generation_workflow.md.

Produce: doc/<NN>_<slug>_outline.md

Include the full scene budget table with frame ranges. Verify the durations sum exactly to the budget in the brief.
Run the Stage 3 done checklist at the end. Do not begin Stage 4 until I explicitly approve the outline.
```

### Stage 3 → Stage 4 (Storyboard)

```
The outline at doc/<NN>_<slug>_outline.md is approved. Proceed to Stage 4 as defined in doc/14_video_generation_workflow.md.

Produce: doc/<NN>_<slug>_storyboard.md

Use the per-scene block format from the workflow doc. Keep all narration out of this file — visuals only.
Run the Stage 4 done checklist at the end. Do not begin Stage 5 until I explicitly approve the storyboard.
```

### Stage 4 → Stage 5 (Transcript)

```
The storyboard at doc/<NN>_<slug>_storyboard.md is approved. Proceed to Stage 5 as defined in doc/14_video_generation_workflow.md.

Produce:
  doc/<NN>_<slug>_transcript.md   (human-readable, with headers and word counts)
  doc/<NN>_<slug>_transcript.txt  (plain text only — pasteable into ElevenLabs / Play.ht / Azure)

Check word counts against the duration budget (~2.5 words per second).
Run the Stage 5 done checklist at the end. Do not begin Stage 6 until I explicitly approve the transcript.
```

### Stage 5 → Stage 6 (Code)

```
The transcript at doc/<NN>_<slug>_transcript.md is approved.

Before writing any code, run:
  node scripts/scaffold-composition.mjs --seq <NN> --slug <slug>

This creates the stub files in src/compositions/<NN>-<slug>/. Then proceed to Stage 6 as defined in doc/14_video_generation_workflow.md:

1. Fill in src/compositions/<NN>-<slug>/data.ts — SCENES array and TOTAL_FRAMES — from the outline and storyboard.
2. Implement src/compositions/<NN>-<slug>/<ComponentName>.tsx using the storyboard as the visual spec.
3. Update metadata.ts with the correct title, description, category, and tags from the brief.
4. Run: npm run typecheck — fix all errors.

Run the Stage 6 done checklist at the end.
```

### Stage 6 → Stage 7 (Render)

```
Stage 6 is approved. Proceed to Stage 7 as defined in doc/14_video_generation_workflow.md.

Run render.py (or the Remotion CLI) for composition ID "<NN>-<slug>" and produce out/<NN>-<slug>.mp4.
Verify the output duration matches the outline within 1 frame.
Run the Stage 7 done checklist at the end.
```

---

## Revision Prompt (Fix One Stage Without Re-doing Later Ones)

```
Revise only doc/<NN>_<slug>_<artifact>.md.

Constraints:
- Keep the durations in doc/<NN>_<slug>_outline.md unchanged.
- Do not touch doc/<NN>_<slug>_transcript.md, doc/<NN>_<slug>_transcript.txt, or any code.
- Reason for revision: <explain what needs to change and why>.
```

---

## Quick Reference — Artifact Paths

| Stage | Artifact |
|---|---|
| 2 — Brief | `doc/<NN>_<slug>_brief.md` |
| 3 — Outline | `doc/<NN>_<slug>_outline.md` |
| 4 — Storyboard | `doc/<NN>_<slug>_storyboard.md` |
| 5 — Transcript (human) | `doc/<NN>_<slug>_transcript.md` |
| 5 — Transcript (TTS) | `doc/<NN>_<slug>_transcript.txt` |
| 6 — Composition | `src/compositions/<NN>-<slug>/` |
| 7 — Rendered video | `out/<NN>-<slug>.mp4` |

Templates for stages 2–5 live in `doc/templates/`.

Scaffolder scripts:
- `npm run new-video -- --seq <NN> --slug <slug> --title "..."` — creates all 5 doc skeletons.
- `npm run scaffold-composition -- --seq <NN> --slug <slug>` — creates the Remotion composition skeleton.

The next available sequence number is `17` or higher (check `doc/` for the current highest `NN`).
