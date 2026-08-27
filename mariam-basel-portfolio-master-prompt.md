# Master prompt — Mariam Basel portfolio (Next.js, front-end only)

Paste everything in the code block below into Claude Code, Cursor, v0, or similar. It's self-contained.

```
You are building a single-page, front-end-only portfolio website in Next.js (App Router) for Mariam Basel, an Account Manager working in creative/social media agencies.

STACK & CONSTRAINTS
- Next.js (App Router) + TypeScript + Tailwind CSS.
- Front-end only: no API routes, no server actions, no database, no auth. Must build cleanly with `next build` and be deployable as a static site (Vercel/Netlify/GitHub Pages).
- All content lives in a single typed data file at data/profile.ts — do not hardcode content inline in components.
- Responsive down to 360px width. Visible keyboard focus states. Respect prefers-reduced-motion.
- Contact section links to mailto:/tel: — no custom form backend.

DESIGN DIRECTION (starting point — refine it, don't skip the thinking)
Mariam's actual day-to-day is the content-production pipeline behind an agency account: client comms, chasing the marketing/design team, publishing posts, following up on reels, sitting in on photoshoots. That workflow — not a generic "portfolio" template — is where the design should come from.

Suggested signature element: present her experience like a content calendar / production board — role blocks styled as scheduled "cards" with small status-tag chips (e.g. "Client-facing", "Content", "Community") instead of generic bullet icons. Use this only if you can execute it with restraint; don't force a kanban literalism onto every section.

Suggested tokens (treat as a draft — produce your own 4–6 color plan and justify it before coding):
- Base: warm off-white (~#F7F3EC), ink text (~#211C1A)
- Primary accent: deep plum/burgundy (~#6B1E3C) — avoid defaulting to terracotta or Instagram-gradient pink/orange, both of which read as the obvious choice for "social media" and are exactly what to avoid per the design brief below
- Secondary accent: warm ochre (~#C68A2E) for tags/highlights
- Type: a tall, slightly condensed display sans for headings (restraint — used big, not everywhere), a warm humanist sans for body copy, and a monospace utility face for date labels/status chips (reinforcing the "production calendar" idea)

Before writing code: write a short design plan (palette with named hex values, 2–3 typefaces and their roles, one-sentence layout concept, the one signature element) and sanity-check it against the "avoid generic AI-portfolio defaults" note above. Only then build.

CONTENT (from Mariam's CV — lightly cleaned for typos; do not invent any metrics, client outcomes, or details not listed below)

Identity:
- Name: Mariam Basel
- Title: Account Manager
- Location: Nasr City, Cairo, Egypt
- Contact: mariiambasill@gmail.com · 01109167075

Summary:
"Account Manager with experience managing client accounts, communicating with clients, and coordinating with marketing and creative teams. Passionate about digital marketing and AI — always eager to learn, grow, and deliver the best results."

Experience (reverse chronological):
1. Account Manager — Thoughts Studio Agency (April 2026 – August 2026)
   Accounts worked on: Zaynara, District Co-Working Space, Wiser Contracting Company, Spider Bees
   - Handled client communication end-to-end
   - Followed up with the marketing team
   - Published posts
   - Followed up on designs & reels
   - Attended photoshoots

2. Account Manager — Mindlytics (Freelance, 2026)
   - Followed up with the team, including moderators, content creators, and graphic designers
   - Attended shooting days and followed up on ads

3. Content Creator — Compactsoft Software Solutions (2024 – 2025)
   - Planned, created, published, and shared original content (text and images)
   - Moderated communities across Facebook, Instagram, and similar platforms

Education:
- Bachelor's in Business Administration — Modern Academy (Grade: Good)
- Course: Digital Marketing (with Adham Hossam)

Skills:
Account Management, Client Relationship Management, Project Management, Communication, Negotiation, Relationship Building

SECTIONS TO BUILD
1. Hero — name, "Account Manager", one-line positioning drawn from the summary, CTA to contact and to experience.
2. About — humanized version of the summary above.
3. Experience — one card per role, reverse chronological, using the bullets above verbatim in substance (light rewrite for flow is fine).
4. Skills — group loosely into "Client & Account" (Account Management, Client Relationship Management, Relationship Building, Negotiation) and "Delivery" (Project Management, Communication) if a grouping helps the layout; otherwise a clean tag list is fine.
5. Education — degree, institution, grade, the one course.
6. Contact/footer — mailto and tel links, no form.

Build the full working project: file tree, data/profile.ts populated with the content above, layout.tsx, page.tsx, and one component per section, plus tailwind.config and globals.css implementing your finished design plan's tokens.
```

## Confirm with Mariam before publishing

- **Name spelling**: the uploaded file is named "Mariam_Bassel" (double s) but the resume header reads "MARIAM BASEL" (single s) — the prompt above uses "Basel" to match the document body; double-check which is correct.
- **Email**: as written it's `mariiambasill@gmail.com` (double i, double l) — worth confirming this isn't a transcription typo before it goes live on a public site.
- **Overlapping 2026 dates**: Thoughts Studio Agency (Apr–Aug 2026) and Mindlytics (2026, freelance) overlap — likely fine since Mindlytics is explicitly freelance, but worth a quick sanity check on order/wording if she wants it framed as concurrent.
