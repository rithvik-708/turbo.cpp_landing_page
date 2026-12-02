# Turbo.cpp landing page

Next.js (App Router) site for [Turbo.cpp](https://github.com/rithvik-708/turbo.cpp).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static prerender of /
npm start
```

## Layout

| Path | Purpose |
|---|---|
| `app/layout.tsx` | Fonts (Sora, DM Sans, IBM Plex Mono via `next/font/google`), metadata |
| `app/globals.css` | All styles; Midnight Graphite tokens in `:root` |
| `app/page.tsx` | Section order |
| `components/sections/*` | One component per page section (static markup) |
| `components/TurboRuntime.tsx` | Client component that starts the interactive runtime |
| `lib/runtime.js` | Animations and interactions: pipeline canvas, architecture explorer, inference simulation, performance demos, terminal |
| `lib/theme.ts` | Palette constants for Canvas/JS drawing (mirrors the CSS tokens) |
| `legacy/index.html` | The previous single-file static version, kept for reference |

To change colors, edit the `:root` tokens in `app/globals.css` and the matching values in `lib/theme.ts`.
