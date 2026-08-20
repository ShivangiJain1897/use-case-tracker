# Use-Case Tracker

A team tracker for use cases, with an **AI triage copilot**. Capture a use case with
its stakeholders, data, and platform; the tracker **flags similar/duplicate use cases**,
lets you **compare** them side by side, and an **Intake Analyst** produces a *provisional*
**RICE-A** score (with per-factor evidence, assumptions, confidence, and the question that
would improve it), a risk overlay, and an AI-fit assessment — while **humans override the
score and make the decision** (with a versioned score history).

Split out of the AI Discovery project to run and evolve independently.

Runs out of the box in **demo mode** (deterministic analysis, no API key, local file store) and
upgrades to **live Claude analysis** + **Postgres** with two environment variables.

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000  (redirects to /intake)
```

Add a use case, watch the duplicate warning, open it, and click **Run analysis**.

## Configuration (all optional for local use)

Copy `.env.example` to `.env.local`:

- `ANTHROPIC_API_KEY` — turns on live Claude analysis (else deterministic demo analysis).
- `ANTHROPIC_MODEL` — optional model override.
- `DATABASE_URL` — a Postgres connection string. **Required for deployment** (a cloud host's
  filesystem is ephemeral); without it, data persists to a local `.data/*.json` file store.
- `APP_PASSWORD` — if set, gates the whole app behind a shared password (Basic auth).

## What's inside

```
app/
  intake/page.tsx            Tracker (list, filter, select-to-compare)
  intake/new/page.tsx        New use case, with live duplicate detection
  intake/[id]/page.tsx       Detail: edit, status, team activity, related, delete
      AnalysisPanel.tsx      AI triage: RICE-A table, risk, missing info, human controls
  intake/compare/page.tsx    Side-by-side comparison + overlap
  studio/page.tsx            Edit the Intake Analyst's prompt
  api/intake/*               CRUD, similar-check, compare, analyze
  api/prompts/*              Studio prompt read/write
  components/Shell.tsx       Collapsible sidebar
lib/
  intake/                    types, store, similarity, analysis (the AI analyst)
  storage/collection.ts      One interface, two backends: Postgres or local file
  llm/                       provider (live Claude / demo), auto-selected by API key
  capabilities/prompts.ts    The editable Intake Analyst prompt + prompt-store
```

**RICE-A** = (Reach × Impact × Confidence) ÷ (Effort × AI-Complexity/2), computed server-side so a
hallucinated total can't slip in. Every factor carries its evidence, assumption, confidence, and
the question that would most improve it. The analysis is always labeled **provisional** — the AI
recommends and explains; accountable humans decide.

## Deploy

Same as any Next.js app: host on Vercel (or similar), set `DATABASE_URL` (e.g. Neon/Supabase
Postgres), `ANTHROPIC_API_KEY`, and optionally `APP_PASSWORD`. Tables auto-create on first use.
