# SmartLearn AI

Placement-prep platform: courses, adaptive quiz, AI weak-topic analysis, study assistant, ATS resume checker, resume builder, job match and roadmap, coding practice (AST), aptitude, GD, mock interview and Placement Readiness Index (PRI). Light and dark themes.

## Run

Serve the folder over HTTP (required for Supabase Auth redirects, Web Workers, and file parsing):

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Auth & account (Supabase Auth)

- **Supabase Auth only** — no demo/local password fallback. Sign up with email + password, log in, or use **Forgot Password** (reset link opens `#/reset` in the same browser).
- **Long-lived session on this computer**: `persistSession: true`, `autoRefreshToken: true`, `storageKey: 'smartlearn-ai-session'` in `localStorage`, plus keep-alive refresh on tab focus/visibility. You stay signed in across reloads and days until you press **Logout** (or clear site data). The 1-hour access token renews automatically using the stored refresh token.
- Email confirmation is disabled on the project so sign-up signs you in immediately; you can re-enable it in Supabase Dashboard → Authentication → Providers → Email.

## Source-Based Courses (Detailed Learning Mode)

Every one of the 9 courses is now structured like a dedicated course from its primary open-source website:

- **Primary source website per course** — Oracle Java Tutorials, PostgreSQL Tutorial, Python Official Tutorial, MIT OCW 6.828, CP Algorithms, MDN Web Docs, Kurose & Ross, Purdue OWL and Khan Academy. Open **Course guide** (`#/sources`) from Explore Courses or any course page for a full explanation, prerequisites, learning outcomes, a step-by-step path on that website, additional free platforms (freeCodeCamp, The Odin Project, GeeksforGeeks, W3Schools, SQLZoo, VisuAlgo, IndiaBIX, web.dev, etc.), and online quiz/practice links.
- **90 detailed lessons** (`js/deep-core.js`, `js/deep-apps.js`) — each has a multi-paragraph beginner-friendly explanation, 4–5 subtopics, a worked example with walkthrough, common mistakes, key takeaways and direct website reference links.
- **Long, website-sourced notes** — every lesson shows expandable structured notes (~700 words on average) with source URLs. **Copy full notes** and **Download notes (Word)** include the entire content and references.
- **Narrated video lectures, minimum 1 minute** — every lesson builds a 197+ word voice narration script split into timed segments, giving a minimum duration of **1:34** (most are 1:45–2:15) with live captions, a full narration transcript, playback speed (0.85x–2x), voice selection and slide-synced narration. `speak()` in `js/ai.js` queues short utterance chunks so long lectures are not cut off by browser TTS limits.
- **Detailed quizzes** — all 100 question explanations were expanded with real reasoning, each question links to reference websites, and AI-generated quizzes request 2–3 sentence explanations.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page shell, loads CSS and scripts in order |
| `css/style.css` | All styling, light and dark themes |
| `js/data.js` | Sample resume, job roles, question bank, lessons, courses, chatbot knowledge |
| `js/deep-core.js` `js/deep-apps.js` | Detailed explanations, concepts, examples, mistakes and website references for all 90 lessons |
| `js/sources.js` | Per-course primary websites, learning paths, platforms, quiz links, long notes builder, ≥1 min narration scripts and expanded quiz explanations |
| `js/ats.js` | Resume parsing, ATS scoring, suggestions |
| `js/state.js` | App state, icons, helper widgets, PRI calculation, sidebar shell, session reset |
| `js/pages.js` | Every screen (including password reset) |
| `js/docx.js` | Builds real Word `.docx` files in the browser |
| `js/extras.js` | Course progress, notifications, profile, custom target role, Word downloads |
| `js/builder.js` | Resume Builder with live preview, live ATS score and debounced autosave |
| `js/apt.js` `js/gd.js` `js/company.js` | Aptitude Practice, GD Practice, Company Prep |
| `js/jobs.js` | Job match across roles + course roadmap for missing skills |
| `js/coding.js` | Coding practice, Web Worker runner, complexity estimate (feeds PRI code score) |
| `js/interview.js` | Multi-turn mock interview with AI scoring + local fallback (feeds PRI interview score) |
| `js/config.js` | Auto-generated from `.env` (gitignored, public publishable key only) |
| `js/supabase.js` | Supabase Auth, Postgres `sl_*` tables, Storage, Realtime, Edge Functions |
| `js/app.js` | Router, auth actions, password reset, search, resume file extraction, events |
| `js/ai.js` | Ask-anything assistant (Edge Function or Profile key) and voice helpers |

## Supabase Backend (Connected)

Project: `illkrehfqrcrdysnisme` (region `ap-south-1`, free tier)

### Environment & Security

- Credentials live in `.env` (gitignored). A template is in `.env.example`.
- Because this is a static HTML/JS app without a bundler, run the helper script after editing `.env` to regenerate the gitignored `js/config.js` (public publishable key only):
  ```powershell
  powershell -ExecutionPolicy Bypass -File .\scripts\sync-env.ps1
  ```
- **Never** put `SUPABASE_SERVICE_ROLE_KEY` or AI secret keys (`GROQ_API_KEY`, `ANTHROPIC_API_KEY`, `GEMINI_API_KEY`, `OPENAI_API_KEY`) into `js/config.js` — store AI keys in **Supabase Dashboard → Edge Functions → Secrets**.

### Database Tables (`public.sl_*`, RLS enabled, owner-only)

- `sl_profiles` — student profile, target role, custom role keywords, PRI scores, weekly goals (auto-created on signup via `handle_new_user()` trigger)
- `sl_resumes` — uploaded/built resume text, builder JSON, and `storage_path` to the original file
- `sl_ats_reports` — ATS score history, section breakdown, keywords, suggestions, job match
- `sl_course_progress` — completed lessons per course (unique on `user_id, course_id, lesson_index`)
- `sl_quiz_attempts` — adaptive quiz scores, Elo ability (`final_theta`), and full answer history
- `sl_aptitude_attempts` — aptitude scores by topic
- `sl_coding_submissions` — DSA practice submissions, test results, and complexity estimates
- `sl_gd_attempts` — group discussion transcripts and evaluation scores
- `sl_interview_sessions` — mock interview transcripts and scores
- `sl_chat_messages` — AI study assistant conversation history
- `sl_notifications` — notifications (Realtime enabled for live badge updates)
- `sl_contact_messages` — public contact form submissions (insert-only for public)

### Storage

- Private bucket `resumes` (5 MB/file, PDF/DOCX/TXT). Files are stored under `<user_uid>/...` with per-user RLS policies.
- Uploaded PDF/DOCX/TXT resumes have their text extracted client-side (`pdf.js`, `mammoth`) and scored; the original file is saved to your private folder.

### Edge Functions

- `ai-chat` — AI proxy with SmartLearn AI project instructions (`assistant`, `interview`, `gd`, and `ats` modes). Reads `GROQ_API_KEY` (or Anthropic/Gemini/OpenAI) from Edge Function Secrets; an optional per-user override key from Profile → AI settings takes priority.
- `ats-analyze` — server-side ATS resume scorer and job match endpoint that persists reports to `sl_ats_reports`.

### Setting Your AI API Key

In Supabase Dashboard → **Edge Functions → Secrets**, add **one** of:
- `GROQ_API_KEY` (uses `llama-3.3-70b-versatile` by default)
- `ANTHROPIC_API_KEY`, `GEMINI_API_KEY`, or `OPENAI_API_KEY`

Or set via CLI:
```bash
supabase secrets set GROQ_API_KEY=your_key_here --project-ref illkrehfqrcrdysnisme
```

Everything is persisted per user in Supabase; PRI, weak topics, dashboard activity, and quiz review all come from real attempts rather than hardcoded demo data.

## Sharing the backend

See [SUPABASE_SHARING.md](SUPABASE_SHARING.md) for inviting GitHub collaborators, adding Supabase team members, end-user sign-ups, public deployment URL config, and MCP access.

Live public repo: <https://github.com/Oviyaprakash125/smartlearn-ai>

## Live Deployment (Cloudflare Pages)
- **Live URL:** https://smartlearn-ai-9ke.pages.dev
- **Cloudflare account:** `a85cffbebe6f65d32f1ab714b0bd9c73`, Pages project `smartlearn-ai` (Direct Upload, production branch `main`)
- Only public files are deployed (`index.html`, `css/`, `js/`, `_headers`, `_redirects`). `.env`, `opencode.json`, and `scripts/` are never uploaded.
- `js/config.js` is generated from `.env` by `scripts/sync-env.ps1` and contains only the Supabase URL + publishable key.
- Redeploy (requires `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in your shell only, never in a file):
  ```powershell
  powershell -ExecutionPolicy Bypass -File .\scripts\sync-env.ps1
  npx wrangler pages deploy dist --project-name smartlearn-ai --branch main
  ```

## Auth & CORS (wired for the live URL)
- Supabase Auth **Site URL:** `https://smartlearn-ai-9ke.pages.dev`
- **Redirect URLs:** live URL + `https://smartlearn-ai-9ke.pages.dev/**`, `https://*.smartlearn-ai-9ke.pages.dev/**`, and local `http://localhost:3000/**`, `http://localhost:8000/**`
- Email auto-confirmation is enabled so Sign Up immediately creates a session (Supabase's built-in mailer is rate-limited); password reset and email change still work from the live origin.
- Edge Functions `ai-chat` and `ats-analyze` return `Access-Control-Allow-Origin: *` and allow the `Origin` header from the live URL.
- AI keys (`GROQ_API_KEY`, `GROQ_MODEL`) live in **Supabase Dashboard → Edge Functions → Secrets**, never in the browser bundle.
