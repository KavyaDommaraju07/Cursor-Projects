# Kavya’s Personal LifeOS

Day-to-day dashboard and action layer for personal life. Not Hexa’s operating system. Not a notes app — Obsidian, Notion, and GoodNotes stay the writing layer; this app only reads context.

## Run

```bash
npm install
npm run dev
```

Then open the Vite URL (usually `http://localhost:5173`).

## What’s in here

- Nine modules (Work, Health, Finance, Learn, Study, Passions, Relationships, Family, Adhoc)
- Morning / nightly briefs
- Daily broadsheet + Sunday *Inky Edit*, archived in-app
- Goals → clarifying questions → proposed milestones/actions → **approval queue**
- 10 PM finance (Fold / INDmoney adapters) and health (Metrics & Goals) pull
- Context chatbot with life-recalibration that never auto-applies
- Monthly / quarterly / annual reviews

Connectors ship in **demo mode** until OAuth and MCP credentials are attached. Calendar and mail writes always go through propose-then-confirm.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm test` | Domain tests (health conflicts, finance taxonomy, curriculum, news validator) |
| `npm run build` | Typecheck + production build |
| `npm run preview` | Preview production build |
