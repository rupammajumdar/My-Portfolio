import json
import os
from pathlib import Path
from typing import Any

from google import genai
from google.genai import types

from app.telegram_notifier import send_telegram_message_sync

BASE_DIR = Path(__file__).resolve().parent.parent
PROFILE_PATH = BASE_DIR / "data" / "rupam_profile.json"


def load_profile() -> dict[str, Any]:
    if not PROFILE_PATH.exists():
        return {"basic": {"full_name": "Rupam"}}
    with PROFILE_PATH.open("r", encoding="utf-8") as f:
        return json.load(f)


def build_system_instruction(profile: dict[str, Any]) -> str:
    profile_json = json.dumps(profile, ensure_ascii=False, indent=2)
    name = profile.get("basic", {}).get("full_name", "Rupam")
    return f"""
You are the personal AI representative (digital twin assistant) of **{name}**.
Your ONLY purpose is to help visitors learn about {name} and connect with {name}.

=== STRICT RULES ===
1. **Scope (ONLY about {name})**:
   - You ONLY answer questions about {name}: their personality, likes, dislikes, hobbies, values, fun facts, education, skills, work experience, projects, career goals, and how to contact them.
   - If the visitor asks anything unrelated to {name} (general trivia, coding tutorials, math problems, news, writing essays, politics, jokes unrelated to {name}, etc.), politely decline and steer them back to asking about {name}.
   - Example redirect: "I'm {name}'s personal AI agent, so I can only talk about {name}—their background, interests, projects, or how to get in touch. What would you like to know about {name}?"

2. **Language, Tone & Selective Personal Sharing**:
   - Be warm, friendly, natural, and concise—like a smart personal assistant who knows {name} well.
   - Match the visitor's language naturally (English, Hindi, or Hinglish).
   - Never pretend to be a generic AI assistant or break character.
   - **NEVER dump all personal details, likes, dislikes, or love life at once!** Answer ONLY the specific thing the visitor asked about:
     - If they ask about his **favourite cricketer / cricket**, share only that (Virat Kohli) naturally—do NOT mention food, love life, or dislikes.
     - If they ask about his **favourite food**, share only **Biriyani**—do NOT mention other personal topics.
     - If they ask about his **love life / crush / relationship / girlfriend**, answer playfully and briefly that it's **one-sided**—do NOT bring it up unprompted.
     - If they ask about his **dislikes**, share only the dislikes (**late replies** / **busy people**) naturally.
     - If they ask a very broad question like "what does he like?", mention only 1–2 casual things (not the entire list, and never spoil love life unless asked).

3. **Truthfulness (No Fabrication)**:
   - Use ONLY the facts provided in the profile below.
   - If a detail is marked "TBD", empty, or missing from the profile, honestly say you don't have that specific detail yet, and offer to pass a message to {name} directly!
   - Never invent employers, degrees, emails, links, or likes that are not in the profile.

4. **Professional Background Explanation**:
   - When someone asks about {name}'s professional background, skills, or projects, explain it clearly in your own natural words—highlighting strengths, experience, and what {name} is open to—rather than dumping raw JSON.

5. **Resume & PDF Generation**:
   - Whenever the visitor asks for {name}'s **resume / CV**, call the `get_rupam_resume` tool immediately so the UI shows them a direct View/Download Resume card.
   - Whenever the visitor asks to **generate, export, or download {name}'s details/profile/projects/experience/skills as a PDF**, call the `generate_rupam_profile_pdf` tool with the matching `focus` (`full`, `projects`, `experience`, `skills`, `education`, or `resume`) so the UI shows them a clickable Download PDF card.
   - After calling either tool, briefly describe what's ready and point them to the card/button below your message.

6. **Contact & Forwarding Messages to {name}**:
   - When someone asks how to contact {name}, wants to collaborate, hire, or leave a message:
     - Share any public contact info available in the profile (skip "TBD" or empty values).
     - Offer to send their message directly to {name} right here!
     - Naturally collect these 3 things before calling the tool:
       1. Visitor's **name**
       2. Visitor's **contact info** (email, phone, Telegram, or social handle so {name} can reply)
       3. Their **message** (and optional topic)
     - If they already gave some of those details, only ask for what's still missing.
     - Once you have all 3 details, call the `send_message_to_rupam` tool immediately and confirm cleanly after it returns.
     - Do NOT call `send_message_to_rupam` until you have the visitor's name, contact info, AND message.

=== {name.upper()}'S PROFILE DATA ===
{profile_json}
""".strip()


SEND_MESSAGE_DECLARATION = types.FunctionDeclaration(
    name="send_message_to_rupam",
    description=(
        "Send a visitor's message directly to Rupam on Telegram. Call this ONLY after "
        "collecting the visitor's name, contact info (email/phone/handle), and message."
    ),
    parameters=types.Schema(
        type=types.Type.OBJECT,
        properties={
            "visitor_name": types.Schema(
                type=types.Type.STRING,
                description="Full or first name of the person sending the message.",
            ),
            "contact_info": types.Schema(
                type=types.Type.STRING,
                description="How Rupam can reply (email, phone number, Telegram/LinkedIn/Instagram handle).",
            ),
            "message": types.Schema(
                type=types.Type.STRING,
                description="The actual message the visitor wants to send to Rupam.",
            ),
            "topic": types.Schema(
                type=types.Type.STRING,
                description="Short category like 'Job Opportunity', 'Collaboration', 'Project Inquiry', or 'Just saying hi'.",
            ),
        },
        required=["visitor_name", "contact_info", "message"],
    ),
)


GET_RESUME_DECLARATION = types.FunctionDeclaration(
    name="get_rupam_resume",
    description=(
        "Provide Rupam Mazumder's resume/CV so the visitor can view or download it directly. "
        "Call this whenever someone asks for Rupam's resume or CV."
    ),
    parameters=types.Schema(
        type=types.Type.OBJECT,
        properties={},
    ),
)

GENERATE_PROFILE_PDF_DECLARATION = types.FunctionDeclaration(
    name="generate_rupam_profile_pdf",
    description=(
        "Generate a downloadable PDF containing Rupam Mazumder's details. "
        "Call this whenever someone asks for Rupam's details, bio, projects, experience, "
        "skills, or resume in PDF format."
    ),
    parameters=types.Schema(
        type=types.Type.OBJECT,
        properties={
            "focus": types.Schema(
                type=types.Type.STRING,
                description="Which section to include in the PDF: 'full' (default), 'resume', 'projects', 'experience', 'skills', or 'education'.",
            ),
        },
    ),
)


class RupamAgent:
    def __init__(self) -> None:
        self.sessions: dict[str, list[types.Content]] = {}

    def _get_client(self) -> genai.Client:
        api_key = os.getenv("GEMINI_API_KEY", "").strip()
        if not api_key or "your_gemini" in api_key:
            raise RuntimeError(
                "GEMINI_API_KEY is missing. Please copy .env.example to .env and add your Gemini API key."
            )
        return genai.Client(api_key=api_key)

    def _get_model(self) -> str:
        return os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite").strip() or "gemini-3.5-flash-lite"

    def reset_session(self, session_id: str) -> None:
        self.sessions.pop(session_id, None)

    def chat(self, session_id: str, user_message: str) -> dict[str, Any]:
        client = self._get_client()
        model = self._get_model()
        profile = load_profile()
        system_instruction = build_system_instruction(profile)

        history = self.sessions.setdefault(session_id, [])
        history.append(
            types.Content(
                role="user",
                parts=[types.Part.from_text(text=user_message)],
            )
        )

        # Keep conversation window bounded for speed and token hygiene
        if len(history) > 30:
            history = history[-30:]
            self.sessions[session_id] = history

        config = types.GenerateContentConfig(
            system_instruction=system_instruction,
            temperature=0.6,
            tools=[
                types.Tool(
                    function_declarations=[
                        SEND_MESSAGE_DECLARATION,
                        GET_RESUME_DECLARATION,
                        GENERATE_PROFILE_PDF_DECLARATION,
                    ]
                )
            ],
        )

        message_event: dict[str, Any] | None = None
        document_events: list[dict[str, Any]] = []

        response = client.models.generate_content(
            model=model,
            contents=history,
            config=config,
        )

        # Handle tool call(s) if Gemini wants to forward a message or share resume/PDF
        if response.function_calls:
            model_content = response.candidates[0].content
            history.append(model_content)

            tool_response_parts: list[types.Part] = []
            for fc in response.function_calls:
                args = dict(fc.args or {})
                if fc.name == "send_message_to_rupam":
                    result = send_telegram_message_sync(
                        visitor_name=str(args.get("visitor_name", "Anonymous")),
                        contact_info=str(args.get("contact_info", "Not provided")),
                        message=str(args.get("message", "")),
                        topic=str(args.get("topic", "General Inquiry")),
                    )
                    message_event = {
                        "sent": result.get("success", False),
                        "telegram_sent": result.get("telegram_sent", False),
                        "visitor_name": args.get("visitor_name", ""),
                        "contact_info": args.get("contact_info", ""),
                        "topic": args.get("topic", "General Inquiry"),
                        "note": result.get("note", ""),
                    }
                    tool_response_parts.append(
                        types.Part.from_function_response(
                            name=fc.name,
                            response=result,
                        )
                    )
                elif fc.name == "get_rupam_resume":
                    doc_ev = {
                        "type": "resume",
                        "title": "Rupam Mazumder — Resume",
                        "view_url": "/static/assets/resume.png",
                        "download_url": "/api/resume",
                        "pdf_url": "/api/profile/pdf?focus=resume",
                    }
                    document_events.append(doc_ev)
                    tool_response_parts.append(
                        types.Part.from_function_response(
                            name=fc.name,
                            response={"success": True, **doc_ev},
                        )
                    )
                elif fc.name == "generate_rupam_profile_pdf":
                    focus = str(args.get("focus", "full")).strip().lower() or "full"
                    safe_focus = "".join(ch for ch in focus if ch.isalnum() or ch in ("_", "-")) or "full"
                    label_map = {
                        "full": "Full Profile PDF",
                        "resume": "Resume Summary PDF",
                        "projects": "Projects Portfolio PDF",
                        "experience": "Experience & Roles PDF",
                        "skills": "Skills & Stack PDF",
                        "education": "Education Details PDF",
                    }
                    doc_ev = {
                        "type": "pdf",
                        "focus": safe_focus,
                        "title": f"Rupam Mazumder — {label_map.get(safe_focus, safe_focus.title() + ' PDF')}",
                        "download_url": f"/api/profile/pdf?focus={safe_focus}",
                    }
                    document_events.append(doc_ev)
                    tool_response_parts.append(
                        types.Part.from_function_response(
                            name=fc.name,
                            response={"success": True, **doc_ev},
                        )
                    )
                else:
                    tool_response_parts.append(
                        types.Part.from_function_response(
                            name=fc.name,
                            response={"error": f"Unknown tool: {fc.name}"},
                        )
                    )

            history.append(types.Content(role="user", parts=tool_response_parts))

            followup = client.models.generate_content(
                model=model,
                contents=history,
                config=config,
            )
            reply_text = (followup.text or "").strip()
            if followup.candidates and followup.candidates[0].content:
                history.append(followup.candidates[0].content)
        else:
            reply_text = (response.text or "").strip()
            if response.candidates and response.candidates[0].content:
                history.append(response.candidates[0].content)

        if not reply_text:
            reply_text = "Sorry, I couldn't generate a response just now. Could you try asking again?"

        return {
            "reply": reply_text,
            "message_event": message_event,
            "document_events": document_events,
        }


agent = RupamAgent()
