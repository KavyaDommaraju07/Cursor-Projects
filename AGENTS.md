# AGENTS.md

## Cursor Cloud specific instructions

Popstrip is a single **Vite + React** SPA (`photobooth`). There is no backend, database, or Docker stack.

### Services

| Service | Command | Notes |
|--------|---------|--------|
| Dev server | `npm run dev` | Default `http://localhost:5173`; use `--host 0.0.0.0` if the app must be reached from outside the VM |
| Production preview | `npm run build` then `npm run preview` | Optional alternative to `dev` for E2E |

### Standard commands (from repo root)

- **Install:** `npm install`
- **Lint:** `npm run lint` (oxlint)
- **Build:** `npm run build` (`tsc -b` + Vite)
- **Dev:** `npm run dev`

### Testing the photobooth without a camera

Use **Demo Mode** in the booth UI (shown when camera access fails or from the camera error panel). It runs the full four-shot countdown and strip composition flow without `getUserMedia`.

### Runtime dependencies

- **Google Fonts** load from `fonts.googleapis.com` in `index.html`; the UI falls back to system fonts if blocked.
- Camera requires a **secure context** (localhost or HTTPS).

### Long-running dev server

Prefer a dedicated tmux session (e.g. `vite-dev-server`) for `npm run dev` so the process survives background agent sessions.
