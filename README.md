# Popstrip

A whimsical, retro-styled digital photobooth. Step behind the curtain, strike four poses, and download a classic photo strip.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`). Camera access requires a secure context (localhost or HTTPS).

## Features

- Live camera preview with mirrored selfie view
- Six film looks: Clean, Vintage, Noir, Candy, Mint, Sunny
- 3–2–1 countdown and flash for each of four shots
- Composed vertical booth strip with brand footer
- Download as PNG, retake, or return home
- Demo Mode when the camera is unavailable (still runs the full strip flow)

## Scripts

| Command           | Description                    |
| ----------------- | ------------------------------ |
| `npm run dev`     | Start the Vite dev server      |
| `npm run build`   | Typecheck and production build |
| `npm run preview` | Preview the production build   |
| `npm run lint`    | Run oxlint                     |
