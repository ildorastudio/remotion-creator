# How to Generate a Video (In-Depth Guide)

This document provides a highly detailed walkthrough on generating and managing videos using the `render.py` Python orchestrator CLI tool.

## Prerequisites
1. **Node Modules**: Installed via `npm install` (Remotion runtime).
2. **Python Environment**: Powered by `uv`. Ensure dependencies are installed with `uv sync` before running the Python scripts.

## Step-by-Step Video Generation

### Step 1: Identifying Available Compositions
You must supply a valid Composition ID for a render to run. You can query the Python database for options:
```bash
uv run python render.py compositions
```
**Advanced Filtering**: Use `--category` to hone in on specific domains:
```bash
uv run python render.py compositions --category foundation
uv run python render.py compositions --category social
```

### Step 2: Preparing Your Payload (Props)
React components are stateless functions relative to their `props`. To generate a custom video, you must pass structured JSON data matching the template's strict Zod schema.
Create a `.json` file inside `data/` or anywhere else. Sample `my-props.json`:
```json
{
  "title": "Welcome to Antigravity",
  "subtitle": "Automating your workflows since 2026",
  "theme": {
    "primaryColor": "#111827",
    "secondaryColor": "#3b82f6",
    "textColor": "#f8fafc"
  }
}
```
**Local Assets Consideration**: If your prop requires an image (e.g., `"/images/logo.png"`), the python script explicitly validates that this asset exists in the `public/` directory before triggering Remotion.

### Step 3: Triggering a Generation Job
With your composition ID and JSON file ready, run:
```bash
uv run python render.py render --id 01-hello-world --props data/my-props.json
```
**Advanced Arguments:**
- `--quality`: Supported options are `low`, `medium`, and `high`. This modifies FFmpeg CRF values under the hood (e.g., high = CRF 16 for near-lossless, low = CRF 32 for smaller data).
- `--output-dir`: Determine the base dump directory. Default is `out`.

### Step 4: Batch Rendering Operations
For iterative rendering based on lots of data (e.g., rendering a video for each 100 users):
1. Place 100 individual JSON files in a directory (e.g., `data/batch-jobs/`).
2. Run the command using the `--batch` flag instead of `--props`.
```bash
uv run python render.py render --id 01-hello-world --batch data/batch-jobs/ --quality medium
```
The server will sequentially execute jobs and save individual distinct manifests in the output directories.

### Step 5: Rendering Still Frames (Thumbnails)
Sometimes you need a thumbnail instead of a full MP4 generation. Instead of rendering a high-compute video, use:
```bash
uv run python render.py render --id 01-hello-world --props data/my-props.json --still --frame 45
```
This renders exactly frame 45 as a static PNG.

### Step 6: Historic Auditing and Reproducibility
The orchestrator logs jobs into an SQLite database (`jobs.db`).
**List recent runs:**
```bash
uv run python render.py history --limit 20
```
**Reproduce a past failure or success:**
You do not need to hunt down the old JSON props file. If you know the job ID (e.g. `a1b2c3d4`), the CLI retrieves the past JSON blob from the SQLite DB and reconstructs the run.
```bash
uv run python render.py reproduce a1b2c3d4 --quality high
```
