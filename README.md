# Omnitrix Portfolio

A 3D interactive portfolio website themed after the Ben 10 Omnitrix, built with React, Three.js, and Framer Motion.

## Tech Stack

- **React 18** + **Vite**
- **Three.js** / **@react-three/fiber** / **@react-three/drei** — 3D Omnitrix scene
- **Framer Motion** — animations
- **Lenis** — smooth scrolling

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## Deploy

Optimized for Vercel deployment. Add a `vercel.json` for SPA fallback:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```
