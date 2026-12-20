import json
import os
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

import httpx

BASE_DIR = Path(__file__).resolve().parent.parent
MESSAGES_LOG = BASE_DIR / "data" / "messages.jsonl"


def _save_local_backup(record: dict[str, Any]) -> None:
    MESSAGES_LOG.parent.mkdir(parents=True, exist_ok=True)
    with MESSAGES_LOG.open("a", encoding="utf-8") as f:
        f.write(json.dumps(record, ensure_ascii=False) + "\n")


def send_telegram_message_sync(
    visitor_name: str,
    contact_info: str,
    message: str,
    topic: str = "General Inquiry",
) -> dict[str, Any]:
    """Send a visitor message to Rupam's Telegram and always save a local backup."""
    timestamp = datetime.now(timezone.utc).astimezone().strftime("%Y-%m-%d %H:%M %Z")
    record = {
        "timestamp": timestamp,
        "visitor_name": visitor_name.strip(),
        "contact_info": contact_info.strip(),
        "topic": topic.strip() or "General Inquiry",
        "message": message.strip(),
    }

    token = os.getenv("TELEGRAM_BOT_TOKEN", "").strip()
    chat_id = os.getenv("TELEGRAM_CHAT_ID", "").strip()

    if not token or not chat_id or "your_telegram" in token or "your_telegram" in chat_id:
        record["telegram_delivered"] = False
        record["status"] = "saved_locally_telegram_not_configured"
        _save_local_backup(record)
        return {
            "success": True,
            "telegram_sent": False,
            "note": (
                "Telegram credentials are not configured yet, so the message was saved "
                "safely in Rupam's local inbox log."
            ),
            "summary": record,
        }

    text_lines = [
        "📩 *New Message via Rupam AI Agent*",
        "",
        f"👤 *From:* {_escape_md(record['visitor_name'])}",
        f"📞 *Contact:* {_escape_md(record['contact_info'])}",
        f"🏷️ *Topic:* {_escape_md(record['topic'])}",
        f"🕒 *Time:* {_escape_md(timestamp)}",
        "",
        "💬 *Message:*",
        _escape_md(record["message"]),
    ]
    payload = {
        "chat_id": chat_id,
        "text": "\n".join(text_lines),
        "parse_mode": "Markdown",
    }

    url = f"https://api.telegram.org/bot{token}/sendMessage"
    try:
        with httpx.Client(timeout=15.0) as client:
            resp = client.post(url, json=payload)
            resp.raise_for_status()
            data = resp.json()
            ok = bool(data.get("ok"))
    except Exception as exc:
        record["telegram_delivered"] = False
        record["error"] = str(exc)
        _save_local_backup(record)
        return {
            "success": False,
            "telegram_sent": False,
            "error": str(exc),
            "note": (
                "Could not reach Telegram right now, but the message was saved in "
                "Rupam's local inbox backup."
            ),
            "summary": record,
        }

    record["telegram_delivered"] = ok
    _save_local_backup(record)
    return {
        "success": ok,
        "telegram_sent": ok,
        "note": "Message delivered directly to Rupam on Telegram!" if ok else "Telegram API returned ok=false.",
        "summary": record,
    }


def _escape_md(text: str) -> str:
    """Escape characters that can break legacy Telegram Markdown parsing."""
    for ch in ("_", "*", "`", "["):
        text = text.replace(ch, f"\\{ch}")
    return text
