# Cleanup Candidates — Safe-to-Delete Inventory

> **Purpose.** A reviewed list of files and folders in this repo that are safe for the user to delete manually. Every entry has a risk rating. No file is deleted by this document — it is a checklist you work through on your own schedule.
>
> **How to use.** Start with the LOW risk section. Everything there can be deleted in one pass with zero follow-up work. The MEDIUM section needs a 30-second spot-check each. HIGH risk entries should be left alone unless you have a reason.

---

## 1. Summary

| Risk | Items | Reclaimable disk |
|---|---|---|
| LOW — delete anytime, regenerates automatically | 5 | ~247 MB |
| MEDIUM — delete if you want, needs one command to restore | 1 | ~256 MB |
| HIGH — don't delete without a plan | — | — |
| KEEP — listed so you know they are not candidates | many | — |

Total safe reclaim if you do everything in LOW + MEDIUM: **~503 MB**.

---

## 2. LOW Risk — Safe to Delete

These are build caches and bytecode. The tooling regenerates them on the next run. Nothing in git tracks them.

### 2.1 Python bytecode caches

| Path | Approx size | How to restore |
|---|---|---|
| `__pycache__/` | ~16 KB | Automatic — regenerated on next Python run |
| `scripts/__pycache__/` | ~12 KB | Automatic — regenerated on next Python run |

**Note.** If you want these to never come back, add `PYTHONDONTWRITEBYTECODE=1` to your shell env. They're already covered by `.gitignore` so they don't pollute commits — they just take a sliver of disk.

### 2.2 Python virtual environment

| Path | Approx size | How to restore |
|---|---|---|
| `.venv/` | ~9.3 MB | Run `uv sync` (rebuilds from `uv.lock` in seconds) |

Only delete if you're short on disk or switching Python versions. Otherwise harmless to keep.

### 2.3 Webpack build cache

| Path | Approx size | How to restore |
|---|---|---|
| `node_modules/.cache/` | ~230 MB | Automatic — rebuilds on next `npm run dev` or render |

This is the single biggest win. Remotion's dev and production webpack caches sit here. The *first* build after deletion is slow (~60–90 sec); subsequent builds are fast again.

### 2.4 Webpack `.old` pack files

| Path | Approx size | Notes |
|---|---|---|
| `node_modules/.cache/webpack/remotion-development-*/index.pack.old` | ~764 KB | Incremental-build backup from webpack |
| `node_modules/.cache/webpack/remotion-production-*/index.pack.old` | ~764 KB | Same, for production |

Subsumed by 2.3 — if you delete `node_modules/.cache/` wholesale, these go with it. Listed separately so you know what the files are.

### 2.5 Rendered output (optional)

| Path | Approx size | Notes |
|---|---|---|
| `out/` | varies | Rendered mp4 outputs. Safe to clear if you've already moved finals elsewhere. |

Not technically a cache — these are your work product. Only clear entries you've archived.

---

## 3. MEDIUM Risk — Delete if You Want, Needs Restore Step

### 3.1 Remotion's cached Chromium

| Path | Approx size | How to restore |
|---|---|---|
| `node_modules/.remotion/chrome-headless-shell/` | ~256 MB | Delete `node_modules/` entirely and run `npm install` (or let Remotion re-download on next render) |

Worth the disk reclaim if you're not rendering for a while. The re-download takes a few minutes and consumes bandwidth. If you render frequently, leave it alone.

---

## 4. HIGH Risk — DO NOT Delete

Listed only so you don't wonder about them.

| Path | Why it's off-limits |
|---|---|
| `node_modules/` (whole folder) | 754 MB, but deleting it breaks every script. Re-install via `npm install` if you ever need to. Not a cleanup target. |
| `.git/` | Git history. Only delete if you're archiving the repo. |
| `package-lock.json`, `uv.lock` | Dependency locks. Never delete — they keep builds reproducible. |
| `.mcp.json` | The MCP config you just added for Remotion Studio. |
| `.claude/` | Claude Code / Cowork IDE settings. |
| `tsconfig.json`, `remotion.config.ts`, `pyproject.toml` | Build configuration. |

---

## 5. KEEP — Files That Look Deletable But Aren't

The audit flagged these as "could be cruft" but each one is actively used. Listed so you don't second-guess them.

### 5.1 Docs — all numbered docs are current

| File | Why it stays |
|---|---|
| `doc/01_repo_overview.md` | Architecture reference |
| `doc/02_video_generation.md` | CLI usage; referenced from README |
| `doc/03_video_customization_and_length.md` | Schema / duration mechanics |
| `doc/04_remotion_how_to_use.md` | Remotion fundamentals |
| `doc/05_remotion_capabilities_list.md` | Capability quick reference |
| `doc/06–10_remotion_capability_*.md` | Deep dives per capability |
| `doc/11_compositions_capabilities_coverage.md` | Maps compositions to capabilities |
| `doc/12_llm_comparison_video_prompt.md` | Act 1 storyboard for composition 18 |
| `doc/13_llm_comparison_synthesis_and_depth.md` | Act 2 storyboard for composition 18 |
| `doc/14_video_generation_workflow.md` | The workflow spec (new) |
| `doc/15_workflow_implementation_plan.md` | Implementation plan (new) |
| `doc/16_cleanup_candidates.md` | This file |
| `doc/codebase-remediation-plan.md` | Open architectural work items — not historical |

### 5.2 Compositions — all 18 are registered

A quick clarification because the audit raised the question: **`12-model-comparison` is NOT a precursor to `18-llm-comparison`.** They are different pieces:

- `12-model-comparison` — an animated radar chart demo comparing Claude model tiers. Category: `data-viz`. Duration: 210 frames.
- `18-llm-comparison` — the 17-scene multi-provider explainer. Category: `marketing`. Duration: ~10,050 frames.

Both are wired into `src/lib/templates/registry.ts`. Keep both.

### 5.3 Assets in `data/` and `public/`

| File | Used by |
|---|---|
| `data/01-hello-world/default.json` | Composition 01 prop examples |
| `data/02-text-animations/default.json` | Composition 02 prop examples |
| `data/06-creative-intro/example-config.json` | Composition 06 prop examples |
| `data/jobs.db` | SQLite used by `render.py` and `scripts/db_manager.py` for job history |
| `public/sample-audio.mp3` (~8.6 MB) | Composition 05 (audio-visualizer) |
| `public/fallback.png` | Fallback image used by `src/components/media/ImageWithFallback.tsx` |

None are orphans. Leave them.

---

## 6. Not Cleanup, But Worth Knowing

Things the audit surfaced that are code-quality issues, not file-deletion targets. Flagging them so they don't get confused with cruft:

- **`src/components/media/LottiePlayer.tsx`** — component exists but is not imported by any composition. This is called out in `doc/codebase-remediation-plan.md`. The fix is either to use it in a composition or remove the component file — that's a code change, not a cleanup. Leave it alone until you decide.
- **`scripts/catalog.py`** — only covers compositions 1–6, out of sync with the TS registry that covers all 18. This is tracked in the remediation plan. Not a deletion target; needs a code update.
- **`src/styles/tokens.css`** — design tokens file that no composition imports. Same category — remediation plan item, not cleanup.

---

## 7. Suggested Deletion Order

When you're ready, do it in this order. Each step is independent — stop whenever you like.

1. `__pycache__/` and `scripts/__pycache__/` — 28 KB, no-op.
2. `node_modules/.cache/` — 230 MB, biggest single win.
3. `.venv/` — 9 MB, only if you're not running Python tooling today.
4. Old mp4s in `out/` that you've archived — varies.
5. `node_modules/.remotion/chrome-headless-shell/` — 256 MB, only if you're pausing rendering for a while.

After steps 1–2 you'll have reclaimed ~230 MB with zero friction and nothing to restore.

---

## 8. One-liner Sanity Checks Before Deleting

Before deleting `.venv/`:

```
uv sync --check
```

Before deleting `node_modules/.cache/`:

```
# No command needed. Cache rebuilds automatically on next dev/render.
```

Before deleting anything in `out/`:

```
ls -lh out/
# Confirm the mp4s you want to remove are not the only copy you have.
```
