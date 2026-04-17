import click
import json
import subprocess
from datetime import datetime
from pathlib import Path
from rich.console import Console
from rich.table import Table
from typing import Optional, Dict, Any

from scripts.db_manager import init_db, create_job, update_job_status, get_job, find_job_by_prefix, list_jobs
from scripts.catalog import get_catalogue, get_composition

console = Console()

VALID_CATEGORIES = {"foundation", "social", "marketing", "data-viz", "utility", "creative"}


def _print_ok(msg: str):
    console.print(f"[bold green]{msg}[/bold green]")


def _print_warn(msg: str):
    console.print(f"[yellow]{msg}[/yellow]")


def _print_err(msg: str):
    console.print(f"[bold red]{msg}[/bold red]")


def normalize_props(props: Dict[str, Any]) -> Dict[str, Any]:
    if props is None:
        return {}
    result = dict(props)
    if "title" in result and result["title"] is None:
        result["title"] = ""
    return result


def validate_assets(props: Any, public_dir: Path) -> bool:
    def check_value(v) -> bool:
        if isinstance(v, str) and (v.startswith("/") or v.startswith("./")):
            asset_path = public_dir / v.lstrip("/")
            if not asset_path.exists():
                _print_warn(f"Warning: Asset not found: {asset_path}")
                return False
        elif isinstance(v, dict):
            return all(check_value(sub) for sub in v.values())
        elif isinstance(v, list):
            return all(check_value(item) for item in v)
        return True

    if not isinstance(props, dict):
        return True
    return all(check_value(v) for v in props.values())


def write_manifest(job_dir: Path, job_id: str, composition_id: str, timestamp: str,
                   status: str, **kwargs):
    manifest = {
        "jobId": job_id,
        "compositionId": composition_id,
        "timestamp": timestamp,
        "status": status,
        **kwargs,
    }
    with open(job_dir / "manifest.json", "w") as f:
        json.dump(manifest, f, indent=2)


def perform_render(composition_id: str, props_data: Optional[Dict], quality: str,
                   output_dir: str, still: bool, frame: int, job_id: Optional[str] = None):
    kind = "still" if still else "video"

    if not job_id:
        job_id = create_job(composition_id, props_data or {}, quality, kind=kind, frame=frame)

    update_job_status(job_id, "processing")

    timestamp = datetime.now().strftime("%Y-%m-%dT%H%M%S")
    job_dir = Path(output_dir) / composition_id / timestamp
    job_dir.mkdir(parents=True, exist_ok=True)

    output_file = job_dir / ("still.png" if still else "video.mp4")

    quality_flags = {
        "low": ["--crf", "32"],
        "medium": ["--crf", "22"],
        "high": ["--crf", "16"],
    }

    cmd = [
        "npx", "remotion",
        "still" if still else "render",
        "src/index.ts",
        composition_id,
        str(output_file),
    ]

    if still:
        cmd.extend(["--frame", str(frame)])
    else:
        cmd.extend(quality_flags[quality])

    if props_data:
        props_data = normalize_props(props_data)
        if not validate_assets(props_data, Path("public")):
            _print_err("Render aborted: one or more local assets are missing.")
            update_job_status(job_id, "failed", error="Missing local assets")
            write_manifest(job_dir, job_id, composition_id, timestamp,
                           "failed", error="Missing local assets")
            return

        temp_props = job_dir / "props.json"
        with open(temp_props, "w") as f:
            json.dump(props_data, f)
        cmd.extend(["--props", str(temp_props)])

    console.print(f"[bold blue]Starting render for [green]{composition_id}[/green] (Job: {job_id[:8]})...[/bold blue]")

    try:
        start_time = datetime.now()
        subprocess.run(cmd, check=True, shell=False)
        duration = (datetime.now() - start_time).total_seconds()

        _print_ok(f"Render completed successfully in {duration:.2f}s!")
        update_job_status(job_id, "success", output_path=str(output_file))
        write_manifest(job_dir, job_id, composition_id, timestamp, "success",
                       durationSeconds=duration, output=str(output_file),
                       quality=quality, props=props_data)

    except subprocess.CalledProcessError as e:
        _print_err(f"Render failed with exit code {e.returncode}")
        update_job_status(job_id, "failed", error=str(e))
        write_manifest(job_dir, job_id, composition_id, timestamp, "failed", error=str(e))


@click.group()
def cli():
    """Remotion Video Platform Orchestrator"""
    init_db()


@cli.command()
@click.option("--category", help="Filter compositions by category.")
def compositions(category):
    """List all available compositions."""
    if category and category not in VALID_CATEGORIES:
        _print_err(f"Unknown category '{category}'. Valid: {', '.join(sorted(VALID_CATEGORIES))}")
        return

    cat = get_catalogue()
    if category:
        cat = [c for c in cat if c.get("category") == category]

    if not cat:
        _print_warn("No compositions found.")
        return

    table = Table(title="Available Compositions")
    table.add_column("ID", style="cyan", no_wrap=True)
    table.add_column("Category", style="green")
    table.add_column("Dimensions", style="dim")
    table.add_column("Description", style="white")

    for comp in cat:
        table.add_row(
            comp["id"],
            comp["category"],
            f"{comp['width']}x{comp['height']}",
            comp["description"],
        )

    console.print(table)
    console.print("\n[bold]Tip:[/bold] Use --id with the 'render' command to start a job.")


@cli.command()
@click.option("--id", "composition_id", required=True, help="The ID of the composition to render.")
@click.option("--props", type=click.Path(exists=True), help="Path to a JSON file containing the props.")
@click.option("--batch", type=click.Path(exists=True), help="Path to a directory containing JSON files for batch rendering.")
@click.option("--quality", type=click.Choice(["low", "medium", "high"]), default="medium", help="Render quality.")
@click.option("--output-dir", default="out", help="Directory where output will be saved.")
@click.option("--still", is_flag=True, help="Render a still image instead of a video.")
@click.option("--frame", default=0, help="The frame to render if --still is used.")
def render(composition_id, props, batch, quality, output_dir, still, frame):
    """Render a Remotion composition."""
    comp = get_composition(composition_id)
    if not comp:
        _print_err(f"Unknown composition ID '{composition_id}'")
        valid_ids = [c["id"] for c in get_catalogue()]
        console.print(f"Valid IDs: {', '.join(valid_ids)}")
        return

    if batch:
        batch_path = Path(batch)
        json_files = list(batch_path.glob("*.json"))
        if not json_files:
            _print_err(f"No JSON files found in {batch}")
            return

        console.print(f"[bold yellow]Found {len(json_files)} jobs in batch mode.[/bold yellow]")
        for props_file in json_files:
            console.print(f"\n[bold]Processing: {props_file.name}[/bold]")
            with open(props_file, "r") as f:
                props_data = json.load(f)
            perform_render(composition_id, props_data, quality, output_dir, still, frame)
    else:
        props_data = None
        if props:
            with open(props, "r") as f:
                props_data = json.load(f)
        perform_render(composition_id, props_data, quality, output_dir, still, frame)


@cli.command()
@click.option("--limit", default=10, help="Number of jobs to list.")
def history(limit):
    """Show the render history."""
    jobs = list_jobs(limit)
    if not jobs:
        _print_warn("No jobs found in history.")
        return

    table = Table(title="Render History")
    table.add_column("Job ID", style="cyan", no_wrap=True)
    table.add_column("Composition", style="green")
    table.add_column("Kind", style="dim")
    table.add_column("Status", style="magenta")
    table.add_column("Created At", style="dim")

    for job in jobs:
        table.add_row(
            job["id"][:8] + "...",
            job["composition_id"],
            job.get("kind", "video"),
            job["status"],
            job["created_at"],
        )

    console.print(table)


@cli.command()
@click.argument("job_id")
@click.option("--quality", type=click.Choice(["low", "medium", "high"]), help="Override original quality.")
def reproduce(job_id, quality):
    """Reproduce a video rendering using a previous job ID."""
    job = get_job(job_id)
    if not job:
        job = find_job_by_prefix(job_id)
    if not job:
        _print_err(f"Job {job_id} not found.")
        return

    _print_ok(f"Reproducing job {job['id'][:8]}...")
    perform_render(
        job["composition_id"],
        job["props"],
        quality or job["quality"],
        "out",
        job.get("kind", "video") == "still",
        job.get("frame", 0),
    )


if __name__ == "__main__":
    cli()
