import os
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, Response
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

load_dotenv()

from app.agent import agent, load_profile  # noqa: E402
from app.pdf_generator import build_profile_pdf_bytes  # noqa: E402
from app.telegram_notifier import send_telegram_message_sync  # noqa: E402

BASE_DIR = Path(__file__).resolve().parent.parent
STATIC_DIR = BASE_DIR / "static"

app = FastAPI(title="Rupam Personal AI Agent", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    session_id: str = Field(min_length=1, max_length=128)
    message: str = Field(min_length=1, max_length=4000)


class ResetRequest(BaseModel):
    session_id: str = Field(min_length=1, max_length=128)


class ContactRequest(BaseModel):
    visitor_name: str = Field(min_length=1, max_length=120)
    contact_info: str = Field(min_length=1, max_length=200)
    message: str = Field(min_length=1, max_length=4000)
    topic: str = Field(default="Portfolio Contact Form", max_length=120)


@app.get("/api/health")
def health() -> dict:
    gemini_ready = bool(
        os.getenv("GEMINI_API_KEY", "").strip()
        and "your_gemini" not in os.getenv("GEMINI_API_KEY", "")
    )
    telegram_ready = bool(
        os.getenv("TELEGRAM_BOT_TOKEN", "").strip()
        and os.getenv("TELEGRAM_CHAT_ID", "").strip()
        and "your_telegram" not in os.getenv("TELEGRAM_BOT_TOKEN", "")
        and "your_telegram" not in os.getenv("TELEGRAM_CHAT_ID", "")
    )
    return {
        "status": "ok",
        "gemini_configured": gemini_ready,
        "telegram_configured": telegram_ready,
        "model": os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite"),
    }


@app.get("/api/profile")
def get_profile_summary() -> dict:
    profile = load_profile()
    basic = profile.get("basic", {})
    prof = profile.get("professional", {})
    return {
        "full_name": basic.get("full_name", "Rupam"),
        "tagline": basic.get("tagline", "Ask me anything about Rupam"),
        "location": basic.get("location", ""),
        "current_role": prof.get("current_role", ""),
        "short_bio": basic.get("short_bio", ""),
    }


@app.get("/api/resume")
def get_resume_file() -> FileResponse:
    resume_path = STATIC_DIR / "assets" / "resume.png"
    if not resume_path.exists():
        raise HTTPException(status_code=404, detail="Resume file not found.")
    return FileResponse(
        str(resume_path),
        media_type="image/png",
        filename="Rupam_Mazumder_Resume.png",
    )


@app.get("/api/profile/pdf")
def download_profile_pdf(
    focus: str = Query(default="full", max_length=60),
) -> Response:
    profile = load_profile()
    pdf_bytes = build_profile_pdf_bytes(profile, focus=focus)
    safe_focus = "".join(ch for ch in focus.lower() if ch.isalnum() or ch in ("_", "-")) or "full"
    filename = f"Rupam_Mazumder_{safe_focus}.pdf"
    return Response(
        content=pdf_bytes,
        media_type="application/pdf",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'},
    )


@app.post("/api/chat")
def chat(req: ChatRequest) -> dict:
    try:
        return agent.chat(req.session_id, req.message)
    except RuntimeError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Agent error: {exc}") from exc


@app.post("/api/reset")
def reset(req: ResetRequest) -> dict:
    agent.reset_session(req.session_id)
    return {"status": "reset"}


@app.post("/api/contact")
def contact(req: ContactRequest) -> dict:
    result = send_telegram_message_sync(
        visitor_name=req.visitor_name,
        contact_info=req.contact_info,
        message=req.message,
        topic=req.topic,
    )
    return {
        "success": result.get("success", False),
        "telegram_sent": result.get("telegram_sent", False),
        "note": result.get("note", ""),
    }


app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")


@app.get("/")
def serve_index() -> FileResponse:
    return FileResponse(str(STATIC_DIR / "index.html"))
