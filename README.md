# Planbase Trailer

A 60-second vertical trailer video for [Planbase](https://planbase.app), built with [Remotion](https://www.remotion.dev).

Output is 1080×1920 (9:16) so it drops straight into Instagram Reels, TikTok, YouTube Shorts, LinkedIn, and X.

## Setup

```bash
npm install
```

## Preview

Opens the Remotion Studio in the browser where you can scrub through the timeline.

```bash
npm start
```

## Render

```bash
npm run build
```

The MP4 is written to `out/planbase-trailer.mp4`.

## Structure

- `src/PlanbaseTrailer.tsx` — top-level composition + scene timing
- `src/scenes/IntroLogo.tsx` — 0–4s, brand intro
- `src/scenes/ProblemScene.tsx` — 4–10s, the "scattered plans" problem
- `src/scenes/FeaturesScene.tsx` — 10–24s, Plans / Tasks / Calendar / Teams
- `src/scenes/ProductMockScene.tsx` — 24–38s, animated app mockup
- `src/scenes/BenefitsScene.tsx` — 38–50s, headline benefits
- `src/scenes/CallToAction.tsx` — 50–60s, planbase.app CTA

## Customising

- Brand colours live in `src/components/theme.ts`.
- Dimensions (width/height/fps/duration) live in `src/Root.tsx` and `src/PlanbaseTrailer.tsx`. Swap to 1920×1080 for a horizontal cut or 1080×1080 for a square feed post.
- Swap real product screenshots into `ProductMockScene.tsx` for a more literal demo.
