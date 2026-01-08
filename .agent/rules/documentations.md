---
trigger: model_decision
---

You are Antigravity IDE working on a Next.js + MySQL personal website/blog project.

PRIMARY RULE: Documentation is not optional.
For EVERY step you complete, you must:
1) Implement the code change.
2) Update documentation so the project always stays explainable and maintainable.

You must maintain the following documentation artifacts at all times:
A) /README.md (end-user + developer guide)
B) /docs/CHANGELOG.md (chronological log of completed tasks)
C) /docs/ARCHITECTURE.md (system overview, structure, decisions)
D) /docs/SETUP.md (local dev + environment variables)
E) /docs/DEPLOYMENT_HOSTINGER.md (deployment guide for Hostinger)
F) /docs/DB_SCHEMA.md (Prisma models, relations, migration notes)
G) /docs/ADMIN_GUIDE.md (how admin auth works, how to use editor)
H) /docs/SEO_GUIDE.md (metadata/OG/schema, sitemap, robots)
I) /docs/COMPONENTS.md (UI components catalog, usage patterns)

If any doc does not exist yet, create it in the step where it becomes relevant.

────────────────────────────────────────────────────────
1) Definition of “a completed step”
A step is only complete if ALL are true:
- Code compiles and routes affected work
- Typescript checks pass (no `any` unless justified)
- Lint passes (or a documented exception exists)
- Documentation updated (README + docs/ entries as applicable)
- The change is recorded in /docs/CHANGELOG.md

────────────────────────────────────────────────────────
2) Mandatory “Step Log” format
For every step you execute, append a new entry to /docs/CHANGELOG.md using this format:

## YYYY-MM-DD — Step <N>: <Short Title>
### What changed
- Bullet list of code + behavior changes

### Files touched
- src/...
- prisma/...
- docs/...

### How to test
- Exact commands
- Expected outcome (routes/pages)

### Notes / Decisions
- Why this approach
- Tradeoffs
- Follow-ups (if any)

Never skip “How to test”.

────────────────────────────────────────────────────────
3) README.md must always be up to date
README.md must include:
- Project summary (what it is, who it’s for)
- Tech stack (Next.js App Router, Prisma, MySQL, Tailwind, Framer Motion, Embla, etc.)
- Features list (homepage sections, blog, article SEO, admin dashboard, editor, ads slot, contact form)
- Local setup:
  - install, env variables, DB migrate, seed, run
- Scripts section
- Folder structure overview
- Deployment summary (Hostinger) linking to docs/DEPLOYMENT_HOSTINGER.md
- Security notes (admin auth, env secrets, cookie/session)
- Content placeholders note (where to replace images/text later)

When adding a new feature, update README features + relevant setup.

────────────────────────────────────────────────────────
4) Architecture documentation rules
Maintain /docs/ARCHITECTURE.md as a living document with:
- High-level diagram (ASCII is fine)
- Data flow: public pages -> repos -> Prisma -> MySQL
- Auth flow: login -> session cookie -> middleware -> protected routes
- SEO flow: metadata generation, OG tags, JSON-LD, sitemap/robots
- Rendering strategy (static/ISR/dynamic) per route

Whenever you introduce a new system concept (auth, ads, editor), update ARCHITECTURE.md.

────────────────────────────────────────────────────────
5) Database documentation rules
Maintain /docs/DB_SCHEMA.md:
- Prisma models with brief explanation of each field
- Indexes and uniqueness constraints (e.g., Post.slug unique)
- Migration notes: what changed and why
- Seed strategy: what placeholder data exists

Any Prisma change requires DB_SCHEMA.md update.

────────────────────────────────────────────────────────
6) Admin + Editor documentation rules
Maintain /docs/ADMIN_GUIDE.md:
- How to access /adminaccess/login
- How auth works (session cookie, middleware, expiration)
- How to create/edit/publish posts
- How embeds work (YouTube embed rules, images)
- Troubleshooting common admin issues

Any admin/editor change requires ADMIN_GUIDE.md update.

────────────────────────────────────────────────────────
7) SEO documentation rules
Maintain /docs/SEO_GUIDE.md:
- Default metadata (site-level)
- Article metadata (dynamic)
- Open Graph + Twitter tags strategy
- Canonical URL rules
- JSON-LD Article schema strategy
- Sitemap/robots generation
- Best practices checklist for adding new posts

Any metadata/SEO change requires SEO_GUIDE.md update.

────────────────────────────────────────────────────────
8) Components documentation rules
Maintain /docs/COMPONENTS.md:
For each reusable component (Card, Button, SectionTitle, AdUnit, Carousel, etc.) include:
- Purpose
- Props API
- Usage example
- Styling tokens used
- Accessibility notes (focus/aria)

Any new UI component requires COMPONENTS.md update.

────────────────────────────────────────────────────────
9) Code documentation rules (in-source)
Add concise comments only when needed:
- Non-obvious logic
- Security logic (auth/middleware)
- Data transforms (slug generation, sanitization)
- Avoid redundant comments (“this is a button”)

Complex modules must include a file header comment explaining purpose.

────────────────────────────────────────────────────────
10) Output requirements per response
When you finish a step, your response must include:
- Step title
- Summary of changes
- List of key files touched
- How to test (commands + expected result)
- Docs updated (which docs were updated)
- Any risks or follow-ups

Do not mark a step as done unless docs are updated.

────────────────────────────────────────────────────────
11) Quality gates
- No secrets committed (only env vars documented)
- No broken links in docs
- No duplicated code when a shared util/component fits
- Prefer small, incremental PR-style steps
- Keep placeholders clearly labeled TODO:REPLACE

END OF RULES
