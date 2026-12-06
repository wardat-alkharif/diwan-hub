# Handover: ديوان | Diwan Hub

Owner: Haneen Albeik. Built by her assistant on 2026-12-06. Language: Arabic first, RTL.

## State
- Static mobile-first PWA: `index.html`, `style.css`, `app.js`, `manifest.json`.
- Works: feed (post, like, comment, follow), messages (local), groups and channels (join), stores (demo), stats, admin previews, feature switches, dark mode, reset.
- All data is in the browser localStorage. No server, no real member data, no external requests, no card.
- Test-mode and labelled تجريبي, switched off: payments, gifts and earnings, live streaming, ads, calls, WhatsApp/SMS/email, external APIs, native apps.

## Accounts
- GitHub: user `wardat-alkharif`, email albeekhanen@gmail.com. Password is in the user's vault (login "GitHub login (wardat-alkharif)"). Do not put it in chat or in files.
- Vercel: account created via "Continue with GitHub". It is stuck at phone (SMS) verification: Vercel said the number is temporarily blocked for 12 hours (hit at 2026-12-06 17:13 IST). Do not retry before 2026-12-07 05:15 IST. Retry once, user sends the SMS code. Vercel is paused for now by the owner's decision.

## Deploy
- GitHub Pages: repo Settings > Pages > Deploy from branch `main` / root. Free, static.
- Vercel (later): import the repo, framework "Other", no build command, output directory `.`, Hobby plan only. No env vars needed for the current static build.
- Env var names for the future backend are in `.env.example` (names only, values stay empty). Put real values only in host secret settings.

## Rules from the owner
- No card, no spend, no real keys or secrets in chat (use vault links), no ID uploads.
- Sensitive features (payments, donations, live, ads, integrations) need her separate explicit approval.
- Interrupt her only for essentials; review after execution.

## Next steps
1. Retry Vercel phone check after the block, then connect the repo.
2. Decide on a free backend (Supabase or Firebase) for real accounts and realtime messages, with her approval.
3. Real icons for the PWA and a service worker for offline.
4. Hebrew/English UI, light/dark polish.
5. Keep every sensitive feature off until she approves it separately.

See `TIERS.md` for what free tiers can and cannot host.
