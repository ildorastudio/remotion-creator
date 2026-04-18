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

## 2. Design Decisions (Pre-resolved)

These were reviewed before building started. Decisions are final; they are not re-opened during implementation.

### Decision A — No Markdown Parsing in Phase 3

The original plan had `scaffold-composition.mjs` parse the outline's scene table and generate `data.ts` from it. **This is dropped.**

**Reasoning:** Markdown table parsing to produce executable TypeScript is inherently brittle. The LLM changes column order, wording, or whitespace between video projects — the parser breaks silently or produces corrupt data. The `18-llm-comparison` precedent shows that `data.ts` is complex domain logic (typed interfaces, nested arrays, computed `TOTAL_FRAMES`) that cannot be reliably reconstructed from a markdown table without domain-specific heuristics.

**Resolution:** The composition scaffolder creates *stub files only* — correctly named, correctly wired into the registry, but with empty/minimal data arrays. The LLM then fills in `data.ts` directly as part of Stage 6, reading the storyboard and outline as its source. This is what it does already; the scaffolder just removes the boilerplate of setting up the file structure.

### Decision B — No .claude/skills Directory

The original Phase 4 placed the workflow skill under `.claude/skills/doc-to-video/SKILL.md`. **This is dropped.**

**Reasoning:** The `.claude/` directory in this repo contains only VS Code launch configuration (`launch.json`, `settings.local.json`). There is no skills infrastructure here; the `.claude/skills/` folder does not exist and is not used by any tooling in this environment.

**Resolution:** Phase 4 is replaced with a kickoff prompt document under `doc/`. This is simpler, format-agnostic, and works with any AI assistant that can read the doc directory.

### Decision C — Naming Convention Is Intentionally Split

The repo uses two conventions deliberately, not by accident:

- `doc/NN_slug_artifact.md` — underscores. All 15 existing doc files follow this. Changing it would break grep patterns, references in the MCP context, and the established precedent.
- `src/compositions/NN-slug/` — hyphens. All 18 existing compositions follow this.
- `out/NN-slug.mp4` — hyphens, matching the composition slug.

**Resolution:** Both conventions are correct in their domains. Scripts translate between them mechanically: `product-launch` → doc files use `product_launch`, composition folder uses `product-launch`. The scaffolder script handles this translation; users never need to think about it.

### Decision D — Phase 2 Script Is Kept; Phase 3 Script Is Scoped Down

**Phase 2 (doc scaffolder):** Kept. A Node script that auto-numbers, conflict-checks existing seq numbers, applies both naming conventions correctly, and prefills metadata is genuinely useful. The LLM cannot reliably check for seq number conflicts or scan the filesystem before writing files — a script is the right tool.

**Phase 3 (composition scaffolder):** Scope reduced. Its job is now: create the folder, create stub files, wire the registry. It does NOT parse markdown. The LLM fills in content; the script only creates the skeleton.

---

## 3. Phased Rollout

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
- [ ] Running `cp doc/templates/_brief.template.md doc/16_my-slug_brief.md` produces a valid starting point.

---

### Phase 2 — Doc Scaffolder Script (half a day)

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
doc/19_product-launch_brief.md
doc/19_product-launch_outline.md
doc/19_product-launch_storyboard.md
doc/19_product-launch_transcript.md
doc/19_product-launch_transcript.txt
```

Each file is pre-populated with the title, sequence number, and current date from the appropriate template. The `src/compositions/19-product-launch/` folder is **NOT** scaffolded yet — that happens at Stage 6 once the storyboard is final.

**Name translation logic (inside the script):**

```
input slug:    product-launch     (always kebab-case from CLI)
doc files:     19_product-launch_brief.md   (NN_slug_artifact.md)
comp folder:   19-product-launch/           (NN-slug/)
output file:   19-product-launch.mp4        (NN-slug.mp4)
```

The script uses the slug directly — no underscore conversion. The `NN_slug_` prefix in doc filenames uses a single underscore as separator between the sequence number, slug, and artifact type.

**Acceptance:**

- [ ] `npm run new-video -- --seq 19 --slug product-launch --title "..."` succeeds.
- [ ] All five doc files exist with correct names and pre-filled metadata.
- [ ] Script errors with a clear message if the seq number is already in use.
- [ ] `package.json` has the `new-video` script added.

---

### Phase 3 — Composition Skeleton Scaffolder (half a day)

A script that creates the `src/compositions/<NN>-<slug>/` folder with correctly-named stub files matching the `18-llm-comparison` structure. The script does **not** parse the outline or storyboard; it produces empty stubs only.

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
├── ProductLaunch.tsx   (stub: imports SCENES from data.ts, renders scene count)
├── data.ts             (stub: empty SCENES array, TOTAL_FRAMES = 0, typed interfaces)
├── schema.ts           (stub: minimal Zod schema { showSubtitle: boolean })
└── metadata.ts         (stub: TemplateDefinition wired to component + TOTAL_FRAMES)
```

The script auto-adds the import line to `src/lib/templates/registry.ts` so the composition appears in Remotion Studio immediately after running the script, even before the LLM has filled in any content.

**What the LLM does after the scaffold:**

The LLM reads `doc/19_product-launch_storyboard.md` and `doc/19_product-launch_outline.md` and fills in `data.ts` with real scene data, interfaces, and TOTAL_FRAMES. This is Stage 6 of the workflow. The scaffold gives the LLM a correctly-wired shell; it does not attempt to generate content itself.

**Acceptance:**

- [ ] The generated composition loads in Remotion Studio with 0 frames (stub state).
- [ ] Stub compiles with `npm run typecheck` without errors.
- [ ] Registry entry is appended in the right place without breaking existing imports.

---

### Phase 4 — Kickoff Prompt Document (optional, one hour)

A single markdown file that packages the whole workflow into a copy-paste prompt. This replaces the earlier idea of a `.claude/skills/` file, which does not exist in this environment.

**Deliverable:**

```
doc/16_workflow-kickoff-prompt.md
```

**Contents of the prompt document:**

1. The exact system prompt to paste at the start of a new video project.
2. Reference to `doc/14_video_generation_workflow.md` as the authoritative workflow — the prompt does not duplicate workflow content.
3. The 11 clarification questions verbatim (so the LLM asks them in order without reading the workflow doc first).
4. Stage transition prompts (copy-paste to move from one stage to the next).

**Acceptance:**

- [ ] Copying the kickoff prompt into a new conversation + providing the topic triggers the 11-question clarification sequence.
- [ ] Prompt references `doc/14_video_generation_workflow.md` rather than duplicating its content.
- [ ] A second user can use this prompt with no prior knowledge of this repo.

---

## 4. Dependencies and Ordering

| Phase | Blocks | Blocked by |
|---|---|---|
| Phase 1 (templates) | 2, 3, 4 | nothing |
| Phase 2 (doc scaffolder) | 4 | Phase 1 |
| Phase 3 (composition scaffolder) | 4 | Phase 1, plus one video's completed storyboard used as a real-world validation case |
| Phase 4 (kickoff prompt) | — | Phases 1–3 |

Start with Phase 1. Phases 2 and 3 can be done in parallel once templates exist. Phase 4 is the polish layer — nice to have, not required for the workflow to be useful.

---

## 5. The Remotion Studio MCP Role

The MCP server matters in Stages 6 and 7 specifically:

| Stage | How the MCP is used |
|---|---|
| 6 — Code | The model reads `src/Root.tsx` and the existing compositions via MCP file tools so it gets imports, registry entries, and the `TemplateDefinition` shape right on the first try. |
| 6 — Code | The model triggers a Studio preview via MCP after wiring up the scaffold, catching schema / duration mismatches before any code is written. |
| 7 — Render | The model invokes the render via MCP, reads the render log, and auto-corrects common issues (missing asset, schema mismatch, composition not registered). |

Stages 1–5 are text-only and do not benefit from the MCP. Do not route them through it.

---

## 6. File and Naming Conventions (locked)

```
doc/<NN>_<slug>_brief.md          ← underscores as separators in doc filenames
doc/<NN>_<slug>_outline.md
doc/<NN>_<slug>_storyboard.md
doc/<NN>_<slug>_transcript.md
doc/<NN>_<slug>_transcript.txt
doc/templates/_*.template.*
src/compositions/<NN>-<slug>/     ← hyphens in composition folder names
out/<NN>-<slug>.mp4               ← hyphens in output filenames
scripts/new-video.mjs
scripts/scaffold-composition.mjs
```

**Why two separator styles?**
- Hyphens in `src/` and `out/` match the established composition naming used by all 18 existing compositions.
- Underscores in `doc/` match the established doc naming used by all 15 existing doc files.
- Changing either convention would require renaming all existing files and updating all cross-references.
- Scripts handle the translation internally. The user always provides a kebab-case slug (`product-launch`) and never needs to think about which separator to use.

**Sequence numbers:**
- `NN` is a two-digit zero-padded sequence. 
- `15` is taken (this file). `16` will be taken by the kickoff prompt (Phase 4).
- The next real video project should start at `17` or higher.
- Run `npm run new-video -- --seq 17 --slug <your-slug>` and the script will validate.

---

## 7. Success Metrics

How we know this worked, measured on the next video project:

| Metric | Baseline (LLM comparison) | Target (next video) |
|---|---|---|
| Number of prompts from idea to finalized brief | 4–5 | 1 kickoff + 11 structured answers |
| Number of prompts from brief to storyboard | 3+ | 1 "approved, continue" |
| Storyboard edits needed before LLM writes data.ts | 2+ rounds | 0 — storyboard is the LLM's direct source |
| External TTS transcript cleanup | manual extraction from prose | paste `.txt` directly |
| Total wall-clock from idea to rendered mp4 | multi-session | one working session |

---

## 8. First Concrete Next Step

Create `doc/templates/` and drop in the five template files. That alone — with no scripts and no kickoff prompt — unlocks the workflow for the next video. Everything after that is acceleration, not enablement.

---

## 9. Open Questions for Phase 3

Things worth deciding before writing `scaffold-composition.mjs`:

1. **Outline validation:** The script cannot parse the outline to fill in `data.ts`, but it should validate that the outline file exists and has a scene table before allowing the composition scaffold to run. Failing early with a clear message ("outline not found — run Stage 3 first") is better than silently creating orphaned stubs.
2. **Schema defaults:** The stub `schema.ts` always starts with `{ showSubtitle: boolean }`. This is intentionally minimal. The LLM expands it when it fills in `data.ts` if the storyboard calls for configurable props.
3. **Asset preflight:** Consider whether the scaffolder should scan the storyboard's "Asset needs" sections and print a warning if any listed asset is missing from `public/`. This is an optional lint step, not a hard block.
