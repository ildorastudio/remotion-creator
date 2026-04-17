# Repository Overview

## What is this repository?
This repository is a programmatic video orchestration platform that seamlessly bridges the gap between Remotion (a React-based video generation framework) and terminal-based environments. It includes a robust Python CLI wrapper (`render.py`) allowing users to easily preview, manage, queue, and render complex data-driven animations without manual React or Webpack configuration steps for each video. 

## In-Depth Architecture

### 1. Python Orchestrator (`render.py`)
This is the heart of the operational workflow.
- **Job Management**: It connects to a lightweight SQLite database (stored at `data/jobs.db` via `scripts/db_manager.py`) where every video rendering request is cataloged with a unique job ID, parameters, status (processing, failed, success), and completion time.
- **Subprocess Execution**: The system abstracts away the underlying Node processes, executing `npx remotion ...` commands under the hood while capturing stdout/stderr safely to reflect status.
- **Reproducibility**: Because of its SQLite backing and JSON file dumping, any past job can be reproduced flawlessly using the `reproduce` command.

### 2. The React Engine (`src/` and `remotion.config.ts`)
- **`remotion.config.ts`**: The baseline configuration dictating default behavior for Remotion output, e.g., using PNG frames (`Config.setVideoImageFormat("png")`), overriding existing outputs automatically, and setting CPU concurrency.
- **`Root.tsx`**: Calculates and registers all `Composition` components to the framework dynamically by mapping over the Template Registry. Handles generation of both landscape and corresponding "portrait" versions dynamically for aspect-ratio adaptability.

### 3. Template Registry (`scripts/catalog.py` & `src/lib/templates/registry.ts`)
The templates exist in a synchronized state across the Python and React environments.
- **`registry.ts`**: Exports arrays of template definitions, holding ID, category, dimensions, schemas, and default props.
- **`catalog.py`**: A python analog that holds the metadata for quick CLI querying without incurring Node runtime overhead.

### 4. Data Storage and Outputs
- **`data/` Directory**: A structured repository of `.json` files. These files hold mock/live data to be injected into video templates during the rendering process.
- **`out/` Directory**: Target location for rendered artifacts. Operations generate a timestamped subfolder (e.g., `out/01-hello-world/2026-04-17T120000/`) containing `props.json`, `manifest.json`, and the final `video.mp4` or `still.png`.

## Workflow Summary
To navigate the platform effectively:
1. Run `npm run dev` to start the live-reload interface in your browser for tweaking UI and physics.
2. Interrogate the template catalog using `uv run python render.py compositions --category social`.
3. Launch customized rendering directly or in parallel using `uv run python render.py render --id <component> --props <json_path>`.
