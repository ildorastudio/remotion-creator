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

3. **Render a Video (uses default props)**:
   ```bash
   uv run python render.py render --id 01-hello-world
   ```

4. **Render with Custom Props (Optional)**:
   ```bash
   # Create a my-props.json file first with your custom data
   uv run python render.py render --id 01-hello-world --props my-props.json
   ```

5. **Render a Still Frame**:
   ```bash
   uv run python render.py render --id 01-hello-world --still --frame 45
   ```

## 🛠 CLI Overview

The `render.py` script is your main entry point:

- `compositions`: List all registered Remotion templates.
- `render`: Trigger a rendering job (single or still; use `--batch` for multiple props files).

## 📂 Project Structure

- `render.py`: Main CLI tool.
- `src/`: Remotion composition source code (React).
- `scripts/`: Internal logic for cataloging.
- `out/`: All rendered videos and images are saved here.

## 📺 Previewing

To preview and edit compositions interactively in your browser:
```bash
npm run dev
```
