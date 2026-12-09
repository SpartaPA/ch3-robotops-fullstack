import json
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

ROOT = Path(__file__).resolve().parent
jobs = json.loads((ROOT / "jobs.json").read_text())
app = FastAPI(title="RobotOps 실습")
app.add_middleware(CORSMiddleware,
                   allow_origins=["http://localhost:3000"],
                   allow_methods=["GET"])

@app.get("/healthz")
def health():
    return {"status": "ok"}

@app.get("/api/summary")
def summary(robot: str = ""):
    rows = [job for job in jobs if not robot or job["robot"] == robot]
    return {"total": len(rows),
            "successes": sum(job["result"] == "ok" for job in rows)}

site = ROOT.parent / "site"
if site.is_dir():
    app.mount("/", StaticFiles(directory=site, html=True), name="console")
