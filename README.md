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

- **Login:** Supabase Auth with Kakao and email. Guests get an anonymous session.
- **AI:** the website never sees the Anthropic API key. It calls `/api/ai` with the user's Supabase token; the server checks the token, counts the request in `ai_usage`, then calls Claude (`claude-opus-5-5` by default) and streams the reply.
- **Limits:** accounts get 30 AI designs and 60 note translations a day; guests get 3 designs and 10 translations in total. Change them in `api/ai.js`.
- **Saving:** settings go to `profiles`, the current room to `rooms`. Row-level security means each user can only read and write their own rows.

## Setup

1. **Supabase:** create a project (region: Seoul). In **SQL Editor**, paste `supabase/setup.sql` and run it.
2. **Supabase → Authentication → Providers:**
   - Email: on.
   - Anonymous sign-ins: on (for guests).
   - Kakao: on, with the REST API key and client secret from your Kakao Developers app.
3. **Supabase → Authentication → URL Configuration:** set the Site URL to your Vercel address and add it to Redirect URLs.
4. **Kakao Developers:** create an app, turn on Kakao Login, and add the Supabase callback URL (`https://YOUR-PROJECT.supabase.co/auth/v1/callback`) as a Redirect URI.
5. **Anthropic Console:** create an API key and add some credit.
6. **Vercel:** import the GitHub repository, then add the environment variables from `.env.example`.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in the values
npx vercel dev               # http://localhost:3000
```
