# Rupam Mazumder — Portfolio & Ask Rupam AI

A monochrome editorial portfolio built with **FastAPI**, **Tailwind CSS**, **Gemini API (`google-genai`)**, **ReportLab PDF generation**, and **Telegram notifications**.

## Features
- **Animated Monochrome Editorial Portfolio**
  - Playful character-by-character `RUPAM` → `PORTFOLIO` loader choreography
  - Hero split-text parallax with custom 3D avatar
  - Velocity-reactive marquee ribbon, scroll progress bar, floating section HUD
  - Animated stat counters, 3D magnetic tilt + spotlight project cards with real thumbnails
  - Interactive AI/ML Playground (Neural Nodes canvas & Insight Simulator)
- **Ask Rupam AI (Integrated Personal Agent)**
  - Grounded strictly in `data/rupam_profile.json`
  - Selective natural personal replies (answers only what's asked, never dumps everything at once)
  - Custom `Space Grotesk` styling with bold red `**highlight**` formatting
  - **Resume Sharing** (`GET /api/resume` + in-chat Resume card)
  - **On-Demand PDF Generator** (`GET /api/profile/pdf?focus=full|resume|projects|experience|skills|education`)
  - **Direct Telegram Forwarding** from both the AI chatbot and the Portfolio Contact Form (`POST /api/contact`)

## Local Setup
1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
2. Copy `.env.example` to `.env` and fill in:
   - `GEMINI_API_KEY`
   - `TELEGRAM_BOT_TOKEN`
   - `TELEGRAM_CHAT_ID`
3. Run the server:
   ```bash
   uvicorn app.main:app --reload
   ```
4. Open `http://127.0.0.1:8000`.

## Deployment (Render / Railway / VPS)
Start command:
```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```
Set `GEMINI_API_KEY`, `TELEGRAM_BOT_TOKEN`, and `TELEGRAM_CHAT_ID` as environment variables in your host dashboard.
