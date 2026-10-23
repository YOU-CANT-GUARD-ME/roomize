# Roomize

Describe a room, see it in 3D at real size, furnish it on budget. Built for 자취생 (students living on their own).

## What's in this folder

| Path | What it is |
| --- | --- |
| `web/` | The website: `index.html`, `styles.css`, `app.js` |
| `models/` | Real 3D furniture models (Poly Haven, CC0). Copied into `web/models/` when the site is built |
| `api/ai.js` | Server function: checks who is asking and their limits, then streams Claude's design back |
| `api/config.js` | Gives the website the public Supabase address and key |
| `api/account.js` | Deletes a user's account when they ask |
| `supabase/setup.sql` | Database tables, security rules and the AI usage limit |
| `Roomize.html` | The Claude artifact version (kept as a backup demo) |

## How it works

- **Login:** Supabase Auth with email and password. Guests get an anonymous session.
- **AI:** the website never sees the Anthropic API key. It calls `/api/ai` with the user's Supabase token; the server checks the token, counts the request in `ai_usage`, then calls Claude (`claude-opus-5-5` by default) and streams the reply.
- **Limits:** accounts get 30 AI designs a day, plus 60 small AI requests (note translations and furniture photos from the room scan). Guests get 3 designs and 30 small requests in total. Change them in `api/ai.js`.
- **Room scan:** the phone's motion sensors measure the room; furniture photos go to `/api/ai` with task `identify` (Claude Haiku 4.5 by default, `ROOMIZE_VISION_MODEL` to change it).
- **Saving:** settings go to `profiles`, the current room to `rooms`. Row-level security means each user can only read and write their own rows.

## Setup

1. **Supabase:** create a project (region: Seoul). In **SQL Editor**, paste `supabase/setup.sql` and run it.
2. **Supabase → Authentication → Providers:**
   - Email: on.
   - Anonymous sign-ins: on (for guests).
3. **Supabase → Authentication → URL Configuration:** set the Site URL to your Vercel address and add it to Redirect URLs.
   - Password reset links come back to this address, so it must be listed.
   - Supabase's built-in email only sends to your project's team members and a few emails an hour. For real users, add your own SMTP (for example Resend) under **Authentication → Emails → SMTP Settings**.
4. **Anthropic Console:** create an API key and add some credit.
5. **Vercel:** import the GitHub repository, then add the environment variables from `.env.example`.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in the values
npx vercel dev               # http://localhost:3000
```
