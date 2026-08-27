---
name: cv-to-nextjs-portfolio
description: Build a front-end-only Next.js personal portfolio site from a CV/resume (PDF, DOCX, image, or pasted text). Trigger this whenever the user uploads or pastes a resume/CV and asks for a "portfolio", "personal site", "personal website", or "landing page" for that person — especially when they say "Next.js", "frontend only", "no backend", or "static site". Covers: extracting and cleaning structured profile data from the CV, flagging inconsistencies for user confirmation, producing a distinctive (non-templated) design direction, and generating the Next.js implementation or a master prompt another coding agent can run. Do not use for multi-page corporate/company sites, CMS-backed sites, or resumes that need ATS formatting — that's the docx/pdf skills' job.
---

# CV → Next.js Portfolio

Turns one person's CV into a single distinctive, front-end-only Next.js portfolio site — either by building it directly, or by producing a self-contained "master prompt" the user can hand to any coding agent (Claude Code, Cursor, v0, etc.) to build it.

## Workflow

### 1. Extract the CV into structured data

If the CV isn't already visible as text in context, use the `file-reading` / `pdf-reading` skill first. Pull out, in this shape:

- **Identity**: name, phone, email, city, (photo if provided)
- **Summary**: 2–4 sentence positioning statement
- **Experience**: role, org, dates, bullets — in reverse-chronological order
- **Education**: degree, institution, dates, grade, notable courses
- **Skills**: flat list, optionally grouped (tools vs. soft skills vs. domain)
- **Extras**: certifications, links (LinkedIn, Behance, portfolio, GitHub), languages

### 2. Clean and flag, don't silently fix

Resumes are messy — typos, inconsistent name spelling across filename vs. header, overlapping dates, stray characters (`ــ` dashes, double spaces). Correct obvious typos in copy you generate (spelling, capitalization), but **surface anything that changes meaning** rather than guessing: name spelling mismatches, contradictory dates, an employer name that could be a proper noun or a typo. Put these in a short "confirm with the person" list at the end of your response — don't block on them.

Never invent facts not present in the CV (metrics, project outcomes, tools) — if the CV is thin on specifics, keep copy general rather than fabricating specifics.

### 3. Design direction

Read `/mnt/skills/public/frontend-design/SKILL.md` and apply it fully — this is the part that keeps the result from looking like a generic resume-to-website template. In particular:
- Ground the design in *this person's* actual field (e.g. an account manager in social/creative agency work reads differently from a backend engineer) — the signature element and tone should come from their world, not a generic "portfolio" template.
- Pick a real typographic and color point of view; avoid the three AI-default looks named in that skill.
- The hero should lead with the most characteristic thing about their work, not a generic name-title-tagline block.

### 4. Tech constraints (frontend-only Next.js)

- Next.js App Router, all Client/Server Components that render statically — **no API routes, no server actions, no database, no auth**.
- Content lives in a typed local data file (e.g. `data/profile.ts`), not fetched at runtime — this is a static personal site.
- Any "contact" affordance is a `mailto:`/`tel:`/social link or an external form service (e.g. Formspree) — never a custom backend.
- Should build cleanly with `next build && next export`-style static output, deployable to Vercel/Netlify/GitHub Pages with zero config.
- Styling: Tailwind CSS by default unless the user specifies otherwise.
- Responsive down to mobile, visible keyboard focus states, respects `prefers-reduced-motion`.

### 5. Two output modes — ask if unclear which one is wanted

- **Build it now**: scaffold the actual Next.js project in the sandbox (`create-next-app`, Tailwind, the data file, page/components), then package and present it.
- **Master prompt only**: write one comprehensive, self-contained prompt (see `references/master-prompt-template.md`) that another coding agent could run cold to produce the same result — used when the person wants to build it themselves in Claude Code, Cursor, v0, etc., or wants a reusable artifact.

If the user says "make me a skill and a master prompt" (rather than asking you to build the site), that means: deliver this SKILL.md-style reusable skill, *and* a filled-in master prompt for their specific CV — not the built site itself.

## Section mapping (adapt names/order to the person's field, don't force all of them)

1. **Hero** — name, role, one-line positioning, primary CTA (contact / view work)
2. **About** — the summary, humanized
3. **Experience** — reverse-chronological, one card/block per role with bullets
4. **Skills** — grouped if there's a natural grouping (tools / soft skills / domain expertise)
5. **Education** — degree, institution, notable coursework
6. **Contact / footer** — email, phone, social links, no form unless requested

## Output

Present either the built project (zipped or as a file tree via `present_files`) or the master-prompt markdown file. Always end with the "confirm with the person" list from step 2 if it's non-empty.
