# Sharing the Supabase backend with other people

The app uses **Supabase Auth + Postgres + Storage + Edge Functions** on the free-tier project `illkrehfqrcrdysnisme`.

## 1. Give people the app (public GitHub repo)

Anyone can clone the repo, copy `.env.shared.example` → `.env`, run `scripts/sync-env.ps1` (generates gitignored `js/config.js`), then serve with `python -m http.server 8000` and open `http://localhost:8000`.

`.env` and `js/config.js` are gitignored. **Never** commit `SUPABASE_SERVICE_ROLE_KEY` or any `*_API_KEY`.

## 2. Add collaborators to the Supabase project (so you/they can manage the backend)

1. Open <https://supabase.com/dashboard/project/illkrehfqrcrdysnisme/settings/team>.
2. Click **Invite team member** → enter their email → choose a role:
   - **Developer** — can edit tables, RLS, Storage and Edge Functions (best for collaborators).
   - **Viewer** — read-only dashboard access.
   - **Owner / Admin** — full billing & member control (only give to people you fully trust).
3. They accept the invite in their Supabase account.

Free tier allows up to **5 team members** (including you). To share with more people, either rotate invites as needed or have them run their own free Supabase project.

**Current collaborators on this repo:** `Oviyaprakash125` (owner). To add someone as a GitHub collaborator:

```powershell
& "C:\Program Files\GitHub CLI\gh.exe" api repos/Oviyaprakash125/smartlearn-ai/collaborators -f username="<their-github-username>" -f permission="push" -X PUT
```

Remove with `-X DELETE`. Only give `admin` permission to people you trust with the repo.

### AI key for shared users
`GROQ_API_KEY` is configured as a **server-side Edge Function secret** on `illkrehfqrcrdysnisme`, so every signed-in student gets AI assistant, AI mock-interview scoring and AI GD replies without needing their own API key. Never put that key in the repo or `js/config.js`; if you rotate it, update Dashboard → Edge Functions → Secrets.

## 3. Let other people sign into the app (end users)

They **do not** need a Supabase dashboard invite. They just:
1. Open the app URL (or run the repo locally).
2. Click **Sign Up** with their email + password → Supabase Auth creates their account.
3. `handle_new_user()` automatically creates their private `sl_profiles` row.
4. All their progress (resumes, quiz, coding, interviews, chat, notifications) is isolated by **Row Level Security** (`auth.uid() = user_id`) — nobody can read or overwrite another student's data.

### Important URL setup for deployed apps
If you deploy the app to a public host (e.g. Vercel/Netlify/Cloudflare Pages), add that origin to:
- Supabase Dashboard → **Authentication → URL Configuration → Site URL** and **Redirect URLs** (add `https://your-domain/**`), so sign-up, login and password-reset redirects work.
- The public publishable key in `js/config.js` is safe to expose in the browser; the RLS policies are what protect data.

## 4. Get the current public publishable key

Supabase Dashboard → **Project Settings → API Keys** → copy the `publishable` key (`sb_publishable_...`) into `.env` as `SUPABASE_PUBLISHABLE_KEY`, then run `scripts/sync-env.ps1`.

Or use the MCP tool `supabase.get_publishable_keys` / `supabase.get_project_url`.

## 5. Sharing with your own coding agents (MCP)

In OpenCode (`~/.config/opencode/opencode.json`) the Supabase MCP server is already configured:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "supabase": {
        "type": "remote",
        "url": "https://mcp.supabase.com/mcp"
      }
    }
  }
}
```

Each person runs `/mcps` → `supabase` → signs into **their own Supabase account** via OAuth. Access is scoped to whatever projects their Supabase account can see, so collaborators only get the permission level their dashboard team role grants.

## 6. Free-tier guardrails

- Do **not** share `SUPABASE_SERVICE_ROLE_KEY` (bypasses RLS) or the Edge Function AI API key with end users.
- Keep `leaked password protection` on in Dashboard → Authentication → Providers (recommended).
- Public contact form (`sl_contact_messages`) is insert-only for anonymous visitors; nobody can read submissions via the client.
- Make the GitHub repository **Public**, but keep `.env` / `js/config.js` gitignored.
