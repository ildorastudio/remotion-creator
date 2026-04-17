# Remotion CLI Examples

A simplified, terminal-driven orchestrator for Remotion video renders.

## 🚀 Quick Start

1. **Install Dependencies**:
   ```bash
   # Install Node packages
   npm install

   # Install Python orchestration dependencies
   uv sync
   ```

2. **List Available Compositions**:
   ```bash
   uv run python render.py compositions
   ```

3. **Render a Video**:
   ```bash
   uv run python render.py render --id 01-hello-world --props data/01-hello-world/default.json
   ```

4. **Render a Still Frame**:
   ```bash
   uv run python render.py render --id 01-hello-world --still --frame 45
   ```

## 🛠 CLI Overview

The `render.py` script is your main entry point:

- `compositions`: List all registered Remotion templates.
- `render`: Trigger a rendering job (single or still; use `--batch` for multiple props files).
- `history`: View previous render jobs.
- `reproduce`: Re-run an old job using its ID.

## 📂 Project Structure

- `render.py`: Main CLI tool.
- `src/`: Remotion composition source code (React).
- `data/`: Sample JSON props for testing.
- `scripts/`: Internal logic for database management and cataloging.
- `out/`: All rendered videos and images are saved here.

## 📺 Previewing

To preview and edit compositions interactively in your browser:
```bash
npm run dev
```
