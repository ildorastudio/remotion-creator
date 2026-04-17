import sqlite3
import json
import uuid
from contextlib import contextmanager
from datetime import datetime
from pathlib import Path
from typing import Optional, Dict, Any, List

DB_PATH = Path("data/jobs.db")


@contextmanager
def _db_connection():
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
        conn.commit()
    finally:
        conn.close()


def init_db():
    with _db_connection() as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS render_jobs (
                id TEXT PRIMARY KEY,
                composition_id TEXT NOT NULL,
                props TEXT,
                quality TEXT,
                status TEXT,
                kind TEXT DEFAULT 'video',
                frame INTEGER DEFAULT 0,
                output_path TEXT,
                error_message TEXT,
                created_at TIMESTAMP,
                updated_at TIMESTAMP
            )
        """)
        conn.execute(
            "CREATE INDEX IF NOT EXISTS idx_render_jobs_created_at ON render_jobs (created_at)"
        )
        # Migrate existing tables that predate the kind/frame columns
        for col_sql in [
            "ALTER TABLE render_jobs ADD COLUMN kind TEXT DEFAULT 'video'",
            "ALTER TABLE render_jobs ADD COLUMN frame INTEGER DEFAULT 0",
        ]:
            try:
                conn.execute(col_sql)
            except sqlite3.OperationalError:
                pass  # column already exists


def create_job(composition_id: str, props: Dict[str, Any], quality: str, kind: str = "video", frame: int = 0) -> str:
    job_id = str(uuid.uuid4())
    now = datetime.now().isoformat()
    with _db_connection() as conn:
        conn.execute(
            "INSERT INTO render_jobs (id, composition_id, props, quality, status, kind, frame, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
            (job_id, composition_id, json.dumps(props), quality, "pending", kind, frame, now, now),
        )
    return job_id


def update_job_status(job_id: str, status: str, output_path: Optional[str] = None, error: Optional[str] = None):
    with _db_connection() as conn:
        conn.execute(
            """UPDATE render_jobs
               SET status = ?,
                   output_path = COALESCE(?, output_path),
                   error_message = COALESCE(?, error_message),
                   updated_at = ?
               WHERE id = ?""",
            (status, output_path, error, datetime.now().isoformat(), job_id),
        )


def get_job(job_id: str) -> Optional[Dict[str, Any]]:
    with _db_connection() as conn:
        row = conn.execute("SELECT * FROM render_jobs WHERE id = ?", (job_id,)).fetchone()
    if row:
        job = dict(row)
        job["props"] = json.loads(job["props"]) if job["props"] else {}
        return job
    return None


def find_job_by_prefix(prefix: str) -> Optional[Dict[str, Any]]:
    with _db_connection() as conn:
        rows = conn.execute(
            "SELECT * FROM render_jobs WHERE id LIKE ? ORDER BY created_at DESC LIMIT 2",
            (prefix + "%",),
        ).fetchall()
    if len(rows) == 1:
        job = dict(rows[0])
        job["props"] = json.loads(job["props"]) if job["props"] else {}
        return job
    return None


def list_jobs(limit: int = 10) -> List[Dict[str, Any]]:
    with _db_connection() as conn:
        rows = conn.execute(
            "SELECT id, composition_id, status, kind, created_at FROM render_jobs ORDER BY created_at DESC LIMIT ?",
            (limit,),
        ).fetchall()
    return [dict(row) for row in rows]
