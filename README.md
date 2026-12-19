# DementiaCare — Smart Caregiver & Family Monitoring Platform with an AI-Powered Elderly Companion

**Trust, Transparency, and Intelligent Care for Elderly Dementia Patients.**

DementiaCare is a full-stack, free-cost, locally runnable web application connecting **Family Members (Admin)**, **Caregivers**, and **Elderly Dementia Patients** on one calming, secure platform.

---

## 1. Free-Cost Technology Stack & Service Limits

| Layer | Choice | Cost | Notes & Free-Tier Limitations |
|---|---|---|---|
| **Frontend** | HTML5, CSS3, JavaScript, Bootstrap 5, Chart.js | Free / Open Source | Served locally via Flask. CDN icons/charts fall back cleanly if offline. |
| **Backend** | Python 3 + Flask | Free / Open Source | REST APIs, CSRF checks, role-based access control, IST scheduler thread. |
| **Database** | **Firebase Firestore** (Spark Plan) | Free Tier | 50K reads/day, 20K writes/day, 1 GiB storage. If credentials are omitted, automatically runs in **Local Persistent Storage** (`instance/local_firestore.json`) so the entire project runs immediately at zero cost. |
| **AI LLM** | **Google Gemini Free Tier** (`gemini-2.5-flash`) / **Groq Free Tier** / **Local Ollama** | Free | Gemini free tier has rate/daily limits via Google AI Studio. Without any key, the app uses the **Built-in Grounded Assistant** (executes real DB tools, persistent memory, multilingual detection, safety guardrails, and all 10 report types). |
| **Voice STT / TTS** | Browser **Web Speech API** (`SpeechRecognition` & `speechSynthesis`) | Free | Works best in Google Chrome or Microsoft Edge; requires internet for Chrome STT. Tap-to-talk only (never records in background). Always provides text alternative. |
| **PDF Reports** | **ReportLab** (Python) | Free / Open Source | Generates all 10 structured care reports offline as branded PDFs. |
| **PDF Text Extraction** | **pypdf** (Python) | Free / Open Source | Extracts readable text from uploaded PDFs for AI summaries (scanned image PDFs are honestly flagged as requiring manual review). |

> **Important:** No paid APIs, subscriptions, or paid cloud hosting are required to run and demonstrate DementiaCare locally on Windows.

---

## 2. Project Folder Structure

```text
dementia/
├── run.py                       # Start server locally on http://127.0.0.1:5000
├── seed_demo.py                 # Optional script to create demo accounts & patients
├── requirements.txt
├── .env.example                 # Copy to .env and add free credentials
├── firestore.rules              # Strict Firebase Firestore security rules
├── firestore.indexes.json       # Recommended composite Firestore indexes
├── app/
│   ├── __init__.py              # Flask factory, CSRF guard, scheduler init
│   ├── config.py                # Env settings & IST (Asia/Kolkata) helpers
│   ├── services/
│   │   ├── db.py                # Firestore + local JSON repository adapter
│   │   ├── auth_service.py      # Password hashing, sessions, RBAC, patient isolation
│   │   ├── audit_service.py     # Immutable activity history & audit logs
│   │   ├── notification_service.py # Deduplicated alerts + honest emergency delivery
│   │   ├── scheduler.py         # Automatic IST medicine & activity monitor
│   │   ├── language_service.py  # EN/KN/HI/ML/TA detection & speech codes
│   │   ├── safety.py            # Medical guardrails & emergency phrasing checks
│   │   ├── memory_service.py    # 3-layer persistent AI memory & rolling summaries
│   │   ├── ai_tools.py          # Authorized website-wide DB tools for AI
│   │   ├── ai_service.py        # Gemini/Groq/Ollama + grounded fallback engine
│   │   ├── report_service.py    # All 10 reports with exact backend arithmetic
│   │   ├── pdf_service.py       # ReportLab PDF exporter
│   │   └── file_service.py      # Safe medical report upload & text extraction
│   ├── routes/
│   │   ├── pages.py             # Landing, login, register, portals, games
│   │   ├── auth.py              # /api/auth/*
│   │   ├── admin.py             # /api/admin/*
│   │   ├── caregiver.py         # /api/caregiver/*
│   │   ├── patient.py           # /api/patient/*
│   │   ├── ai.py                # /api/ai/*
│   │   ├── reports.py           # /api/reports/*
│   │   └── shared.py            # /api/health, /api/sync, /api/notifications, /api/emergency
│   ├── templates/               # Calming responsive HTML5 + Bootstrap templates
│   └── static/                  # main.css, api.js, voice.js, admin.js, caregiver.js, patient.js, games.js, logo.svg
└── tests/
    └── test_app.py              # Automated end-to-end verification suite
```

---

## 3. Windows Local Installation & Run Guide

Open **PowerShell** inside the `dementia` folder:

```powershell
# 1. Install dependencies (ReportLab & pypdf are needed for PDF export/extraction)
pip install -r requirements.txt

# 2. Copy environment template
Copy-Item .env.example .env

# 3. (Optional) Load demonstration accounts & sample patient data
python seed_demo.py

# 4. Run the DementiaCare server
python run.py
```

Open your browser at: **http://127.0.0.1:5000**

---

## 4. Configuring Firebase Firestore (Free Spark Plan)

1. Go to [Firebase Console](https://console.firebase.google.com/) and create a project (choose the **Free Spark Plan**).
2. Enable **Build → Firestore Database** in production mode.
3. Paste the contents of [`firestore.rules`](firestore.rules) into the **Rules** tab and click **Publish**.
4. Go to **Project Settings → Service Accounts → Generate new private key**.
5. Save the downloaded JSON file safely **outside** git (e.g., `instance/firebase-key.json` — already gitignored).
6. In `.env`, set:
   ```env
   FIREBASE_CREDENTIALS_PATH=instance/firebase-key.json
   FIREBASE_PROJECT_ID=your-firebase-project-id
   ```
7. Restart `python run.py`. Check `/api/health` or the login page footer to confirm **Firebase Firestore (Connected)**.

> If `FIREBASE_CREDENTIALS_PATH` is left blank, DementiaCare automatically stores all 13 collections in `instance/local_firestore.json` with identical CRUD behavior so your demo works immediately offline!

---

## 5. Configuring Free AI Providers (Optional but Recommended for Open-Ended Multilingual Chat)

### Option A: Google Gemini API (Free Tier — Recommended)
1. Visit [Google AI Studio](https://aistudio.google.com/apikey) and create a free API key (no card required on free tier).
2. In `.env`, set:
   ```env
   AI_PROVIDER=auto
   GEMINI_API_KEY=your_gemini_key_here
   GEMINI_MODEL=gemini-2.5-flash
   ```
3. Restart `python run.py`. Gemini natively supports **English, Kannada, Hindi, Malayalam, Tamil**, and tool-calling over DementiaCare's authorized backend APIs.

### Option B: Local Ollama (100% Free & Offline)
1. Install [Ollama](https://ollama.com/) and pull a model: `ollama pull llama3.2`.
2. In `.env`, set:
   ```env
   AI_PROVIDER=ollama
   OLLAMA_BASE_URL=http://localhost:11434
   OLLAMA_MODEL=llama3.2
   ```

### Option C: Zero-Key Built-in Grounded Mode
Leave all API keys blank. The built-in engine still runs real database queries, detects EN/KN/HI/ML/TA, stores & retrieves persistent personal memories, enforces safety guardrails, and generates all 10 reports!

---

## 6. Optional Demonstration Accounts (after running `python seed_demo.py`)

| Role | Login Credentials | Patient Scope |
|---|---|---|
| **Family Admin 1** | `admin@dementiacare.demo` / `DemoAdmin@123` | `DC-DEMO1` (Meera Rao) |
| **Caregiver 1** | `caregiver@dementiacare.demo` / `DemoCare@123` | Assigned `DC-DEMO1` |
| **Patient 1 (PIN)** | Patient ID `DC-DEMO1` / PIN `1234` | `DC-DEMO1` only |
| **Family Admin 2** | `family2@dementiacare.demo` / `DemoAdmin@123` | `DC-DEMO2` (isolated from Admin 1!) |
| **Caregiver 2** | `caregiver2@dementiacare.demo` / `DemoCare@123` | Assigned `DC-DEMO2` |
| **Patient 2 (PIN)** | Patient ID `DC-DEMO2` / PIN `4321` | `DC-DEMO2` only |

---

## 7. Running Automated Tests

```powershell
python -m unittest discover -s tests -v
```

---

## 8. Important Safety, Privacy & Medical Limitations

- **Not a medical device:** DementiaCare AI never diagnoses dementia, prescribes medicines, recommends dosage changes, or alters schedules.
- **Unconfirmed medicine wording:** If a scheduled medicine window passes without caregiver recording, it is labeled **Missed – Not recorded / Unconfirmed**, never claiming with certainty that it was skipped.
- **Explicit caregiver confirmation:** A dose can only be marked *Completed* after a caregiver checks the administration confirmation box.
- **Emergency alerts:** The **HELP** button sends verified in-app dashboard alerts to authorized family/caregiver accounts. It does **not** automatically place SMS/phone calls; always call local emergency services (India: **112** or **108**) in an emergency.
- **Microphone privacy:** Voice input only activates when tapped by the user. Never runs continuous background recording.
- **Consent & memory control:** Patients and family Admins can pause memory storage, view saved memories, and delete memories or conversation history anytime.
