# What the free tiers can and cannot host (for the 13-item spec)

Checked against general knowledge of free plans (GitHub Pages, Vercel Hobby, Supabase/Firebase free). Verify current limits before relying on them. Treat the spec as a feature list.

| # | Spec item | This repo now | Free tier can host? |
|---|-----------|---------------|---------------------|
| 1 | Android and iOS app | PWA (installable web app) | Web/PWA yes. Native store apps need developer accounts (Google about 25 USD once, Apple 99 USD per year). Not done. |
| 2 | Facebook-style posts, likes, comments, share, follow | Working local demo | UI yes. Real multi-user needs a database and auth (Supabase/Firebase free tier fits small scale). |
| 3 | Instant 1:1 and group messaging | Local simulation | Needs realtime backend. Free tiers of Supabase/Firebase support it at small scale. |
| 4 | Voice and video calls | Disabled placeholder | Needs WebRTC plus TURN servers. Hard on free tiers. |
| 5 | Groups and channels | Local demo | Same as item 2. |
| 6 | Live audio/video streaming with viewer limit | Disabled | Not on free hosting. Needs a streaming provider (paid or tight free limits). |
| 7 | Virtual gifts and earnings | Disabled, label تجريبي | Virtual only, no monetary value. Cashing out is a legal and payments matter, out of scope. |
| 8 | Multi-vendor stores | Demo list, test orders | UI yes. Real orders and payments need a backend and payment provider. |
| 9 | Ads and promotion | Disabled | Needs ad system and billing. Not free. |
| 10 | WhatsApp, SMS, email, external APIs | Disabled | Provider accounts and keys required, usually paid or approval-gated. |
| 11 | Three admin panels | Preview cards | Needs auth and roles on a backend. |
| 12 | Stats and reports | Local counters | Real analytics need stored events. |
| 13 | Extensible architecture | Static modules | Plan: Next.js or similar plus Supabase when a backend is approved. |

Static hosting limits: GitHub Pages (public repo, static only, soft 1 GB site / 100 GB per month bandwidth). Vercel Hobby (personal, non-commercial use, serverless limits). Vercel is blocked right now (see HANDOVER.md).
