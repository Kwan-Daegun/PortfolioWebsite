# Project memory

## Product intent & audience

- Single-developer indie game portfolio; games are the primary focus, with secondary sections for experiments, about, and contact.
- Audience: players, potential collaborators, and industry visitors; individual (not company/team) branding.
- Games section: cards with cover, title, description, genre, dev status, engine; "View Details" opens modal with screenshots, videos, features.
- Games are downloadable: each game's data model includes an optional build link field; download actions appear automatically on card and detail modal when set.
- Projects section: prototypes/experiments with images, tech stack, GitHub links.
- Contact: email, GitHub/social links, simple form that persists messages.

## Brand personality & voice

- Personal, creative, passionate indie studio-of-one feel — not corporate or dashboard-like.
- Cinematic, premium, "crafted" tone; first-person voice on About section.

## Visual design & UX direction

- Dark palette: near-black/charcoal base, midnight blue, subtle purple/violet accents (electric violet highlights, warm cream text per implemented design).
- Glassmorphism panels, soft gradients, subtle glows; avoid template feel.
- Modern typography, clean layouts, large visuals especially for game cards/showcases.
- Smooth scroll, sticky nav, hover interactions and tasteful animations (avoid excessive animation).
- Fully responsive (desktop/tablet/mobile); reusable components; original layout (reference image inspired, not copied).

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind, lucide-react icons, `@/` path alias (per `.bolt/prompt`); no extra UI/icon packages unless needed.
- Supabase used for contact form message storage; RLS enabled with least-privilege public grants.
- Detail view implemented as modal rather than separate page.
- Download support: data-driven field per game (path under `public/downloads`, e.g. `/downloads/<game>.zip`); download buttons render on card and detail modal only when the field is populated; unreleased games show "Coming soon" with no broken link.
- Deployment target: Vercel (user-declared). Static Vite build works as-is; no special deployment code needed.
- Secrets policy: only public/anon Supabase connection variables in Vercel environment variables; service-role key must never be committed or deployed. Auth/credentials live in secure storage (env vars), never in the repo.
- Build, type-check, and lint verified clean; live browser preview unavailable in workspace — QA is code-level only.

## Open questions & assumptions

- Placeholder content assumed for developer name, games, projects, avatar, and social links until user supplies real data.
- Game data lives in a single source for game/project info — exact file location not yet user-confirmed.
- No gameplay videos/screenshot assets or build ZIPs yet; modal media slots and download fields await real assets.
- Live email deliverability vs. stored inbox: messages are stored, not emailed — confirm preferred follow-up flow.
- Whether downloads need file size, version, or platform labels is undecided.
- Vercel env vars not yet confirmed as configured by the user; verify contact form works on the deployed URL after publish.