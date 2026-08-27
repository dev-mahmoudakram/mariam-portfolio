# Master prompt template

Fill every `{{placeholder}}` from the extracted CV data before handing this to a coding agent. Delete this instruction line when done.

```
You are building a single-page, front-end-only portfolio website in Next.js (App Router) for {{name}}, a {{role/title}}.

STACK & CONSTRAINTS
- Next.js (App Router) + TypeScript + Tailwind CSS.
- Front-end only: no API routes, no server actions, no database, no auth. Must build with `next build` and be deployable as a static site (Vercel/Netlify/GitHub Pages).
- All content lives in a single typed data file at data/profile.ts — do not hardcode content inline in components.
- Responsive down to 360px width. Visible keyboard focus states. Respect prefers-reduced-motion.
- Contact section links to mailto:/tel:/social — no custom form backend.

DESIGN DIRECTION
Before writing code, produce a short design plan: a 4–6 color token palette (named hex values), two typefaces (a characterful display face used with restraint + a body face), a layout concept in one or two sentences, and one "signature element" — a single distinctive visual/interaction idea grounded in {{name}}'s actual field ({{field/industry}}), not a generic portfolio template. Avoid: cream-background+serif+terracotta, near-black+single-neon-accent, and broadsheet-hairline-columns as unexamined defaults — only use one of these if it's a deliberate fit, not the default reach.

CONTENT (from {{name}}'s CV — use verbatim facts, you may lightly rewrite for flow but never invent metrics or achievements not stated)

Identity:
- Name: {{name}}
- Title/role: {{role}}
- Location: {{city}}
- Contact: {{email}} · {{phone}}
- Links: {{links, if any}}

Summary:
{{summary}}

Experience (reverse chronological):
{{for each role: Title — Organization (dates); bullets}}

Education:
{{degree — institution (dates), grade}}
{{notable coursework, if any}}

Skills:
{{flat or grouped list}}

SECTIONS TO BUILD
1. Hero — name, role, one-line positioning pulled from the summary, primary CTA to contact/experience.
2. About — humanized version of the summary.
3. Experience — one block per role, reverse chronological, bullets kept tight.
4. Skills — grouped if a natural grouping exists.
5. Education — degree, institution, coursework.
6. Contact/footer — email, phone, social links.

Build the full working project: file tree, data/profile.ts, layout.tsx, page.tsx, and components for each section, plus tailwind.config and globals.css implementing the palette/type tokens from the design plan above.
```
