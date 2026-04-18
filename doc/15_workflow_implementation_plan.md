# Implementation Plan: Idea-to-Video Workflow

> **Companion to** `14_video_generation_workflow.md` — that doc is the *what* (the 7-stage process). This doc is the *how* (the files to create, the tools to wire up, the order to do the work, and the "done" bar).
>
> **Goal.** Turn the 7-stage workflow into something the user can execute with one kickoff prompt, so the next video ("topic X") goes from idea to rendered mp4 without re-prompting for requirements or structure.

---

## 1. What "Done" Looks Like

By the end of this plan:

1. A single kickoff prompt produces a complete set of artifacts in the right folders, in the right order, with the right names.
2. Each stage has a reusable template file — the LLM fills it in instead of inventing structure on the fly.
3. The Remotion Studio MCP server is used during Stage 6/7 so code iteration is tight.
4. The user has a clear "approve and continue" gate between every stage.
5. One command (`npm run new-video`) scaffolds the doc skeletons for a new project.

---

## 2. Phased Rollout

The work splits into four phases. Each phase is independently useful — if you stop after Phase 1, you still have a better experience than today.

### Phase 1 — Templates (half a day)

Create the empty-form versions of each stage artifact. The LLM fills them in; it does not invent headings or sections.

**Deliverables:**

```
doc/templates/
├── _brief.template.md
├── _outline.template.md
├── _storyboard.template.md
├── _transcript.template.md
└── _transcript.template.txt
```

Each template is a copy of the "Required sections" block from `14_video_generation_workflow.md` with `<PLACEHOLDERS>` instead of content. The LLM's job at each stage is: copy the template, fill it in, and run the done-checklist.

**Acceptance:**

- [ ] Five template files exist under `doc/templates/`.
- [ ] Each template has a 1-line comment at the top pointing back to the matching stage in `14_video_generation_workflow.md`.
- [ ] Running `cp doc/templates/_brief.template.md doc/NN_<slug>_brief.md` produces a valid starting point.

### Phase 2 — Scaffolder Script (half a day)

A small Node script that provisions all five doc skeletons at once given a slug and a sequence number.

**Deliverables:**

```
scripts/new-video.mjs
```

**Behavior:**

```
node scripts/new-video.mjs --seq 19 --slug product-launch --title "Product Launch Teaser"
```

Creates:

```
doc/19_product_launch_brief.md
doc/19_product_launch_outline.md
doc/19_product_launch_storyboard.md
doc/19_product_launch_transcript.md
doc/19_product_launch_transcript.txt
```

Each file is pre-populated with the title, sequence number, and current date. The `src/compositions/19-product-launch/` folder is NOT scaffolded yet — that happens at Stage 6 once the storyboard is final.

**Acceptance:**

- [ ] `npm run new-video -- --seq 19 --slug product-launch --title "..."` succeeds.
- [ ] All five doc files exist with correct names and pre-filled metadata.
- [ ] Script errors with a clear message if the seq number is already in use.
- [ ] `package.json` has the `new-video` script added.

### Phase 3 — Composition Scaffolder (half a day)

A script that takes a finalized outline + storyboard and generates the `src/compositions/<NN>-<slug>/` folder with stub files in the exact shape of `18-llm-comparison`.

**Deliverables:**

```
scripts/scaffold-composition.mjs
```

**Behavior:**

```
node scripts/scaffold-composition.mjs --seq 19 --slug product-launch
```

Creates:

```
src/compositions/19-product-launch/
├── ProductLaunch.tsx      (stub component that renders scene titles)
├── data.ts                (SCENES array parsed from outline.md, TOTAL_FRAMES computed)
├── schema.ts              (Zod schema stub)
└── metadata.ts            (TemplateDefinition with title + description from brief)
```

The script parses `doc/NN_<slug>_outline.md` to extract the scene table and produces `SCENES` with matching durations. The LLM then fills in the visuals — but the registry wiring, durations, and file structure are already correct.

Also: auto-add the import line to `src/lib/templates/registry.ts` so the composition appears in Remotion Studio immediately.

**Acceptance:**

- [ ] The generated composition loads in Remotion Studio without code changes.
- [ ] Durations in `data.ts` match the outline scene-for-scene.
- [ ] Registry entry is appended in the right place without breaking existing imports.

### Phase 4 — Kickoff Skill (optional, a day)

A Cowork skill (`doc-to-video`) that packages the whole workflow. When invoked, it:

1. Asks the 11 clarification questions via `AskUserQuestion`.
2. Runs `scripts/new-video.mjs` with the inferred seq/slug.
3. Drafts the brief, outline, storyboard, transcript — pausing at each "done" checklist for user sign-off.
4. Runs `scripts/scaffold-composition.mjs` once the storyboard is approved.
5. Uses the Remotion Studio MCP to preview and iterate on scenes.

**Deliverables:**

```
.claude/skills/doc-to-video/
└── SKILL.md
```

**Acceptance:**

- [ ] Skill triggers on phrases like "make a video about X", "new video project".
- [ ] The skill references `doc/14_video_generation_workflow.md` rather than duplicating its content.
- [ ] End-to-end run on a fresh topic produces a rendered mp4 without ad-hoc prompting.

---

## 3. Dependencies and Ordering

| Phase | Blocks | Blocked by |
|---|---|---|
| Phase 1 (templates) | 2, 3, 4 | nothing |
| Phase 2 (doc scaffolder) | 4 | Phase 1 |
| Phase 3 (composition scaffolder) | 4 | Phase 1, plus one video's outline used as a parsing test case |
| Phase 4 (skill) | — | Phases 1–3 |

Start with Phase 1. Phases 2 and 3 can be done in parallel once templates exist. Phase 4 is the polish layer — nice to have, not required for the workflow to be useful.

---

## 4. The Remotion Studio MCP Role

The MCP server you added matters in Stages 6 and 7 specifically:

| Stage | How the MCP is used |
|---|---|
| 6 — Code | The model reads `src/Root.tsx` and the existing compositions via MCP file tools so it gets imports, registry entries, and the `TemplateDefinition` shape right on the first try. |
| 6 — Code | The model triggers a Studio preview via MCP after each scene is wired up, rather than waiting for the user to reload. Catches schema / duration mismatches in seconds. |
| 7 — Render | The model invokes the render via MCP, reads the render log, and auto-corrects common issues (missing asset, schema mismatch, composition not registered). |

Stages 1–5 are text-only and do not benefit from the MCP. Do not route them through it.

---

## 5. File and Naming Conventions (locked)

```
doc/<NN>_<slug>_brief.md
doc/<NN>_<slug>_outline.md
doc/<NN>_<slug>_storyboard.md
doc/<NN>_<slug>_transcript.md
doc/<NN>_<slug>_transcript.txt
doc/templates/_*.template.*
src/compositions/<NN>-<slug>/
out/<NN>-<slug>.mp4
scripts/new-video.mjs
scripts/scaffold-composition.mjs
.claude/skills/doc-to-video/SKILL.md
```

- `NN` is a two-digit zero-padded sequence. Next available: `15` is taken (this file), so the next video starts at `16` or higher.
- `slug` is lowercase-hyphenated; the composition folder uses the hyphen form, the doc files use underscore form (filesystem convention in this repo).

---

## 6. Success Metrics

How we know this worked, measured on the next video project:

| Metric | Baseline (LLM comparison) | Target (next video) |
|---|---|---|
| Number of prompts from idea to finalized brief | 4–5 | 1 kickoff + 11 structured answers |
| Number of prompts from brief to storyboard | 3+ | 1 "approved, continue" |
| Storyboard edits needed for code generation | 2+ rounds | 0 — storyboard parses cleanly into `data.ts` |
| External TTS transcript cleanup | manual extraction from prose | paste `.txt` directly |
| Total wall-clock from idea to rendered mp4 | multi-session | one working session |

---

## 7. First Concrete Next Step

Create `doc/templates/` and drop in the five template files. That alone — with no scripts and no skill — unlocks the workflow for the next video. Everything after that is acceleration, not enablement.

---

## 8. Open Questions to Resolve Before Building Phase 3

Things worth deciding before writing `scaffold-composition.mjs`:

1. Does the outline table format need to be stricter so the parser is reliable? Probably yes — the parser should reject an outline where durations don't sum to `TOTAL_FRAMES`.
2. Should the schema.ts be inferred from the storyboard's "Data / props this scene needs" blocks, or always a minimal `{ showSubtitle: boolean }` default that the user edits? Start minimal.
3. How are assets handled? Proposal: the storyboard's "Asset needs" section becomes a preflight check — the scaffolder refuses to run if a listed asset is missing from `public/`.
