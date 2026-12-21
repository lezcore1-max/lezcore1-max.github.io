# Vansh Sharma — ML Engineering Portfolio

A static-exported personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**. Styled as a dark-only **monochrome editorial** monograph (`#0A0A0A` ground, `#F2F0EB` ink, subtle inline-SVG film grain, white-framed print mats, Instrument Serif + Caveat + Inter + JetBrains Mono) with a replayed project demo, LED dot-matrix ticker, two-way focus switch (`LLM systems` vs `Data and recommenders`), and pure grayscale SVG diagrams.

## Quickstart

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # ESLint checks
npx tsc --noEmit # TypeScript strict check
npm run build    # Static export written to ./out
```

## Editing Content (Typed Data Layer)

All portfolio copy, metrics, links, and project case studies live in typed data files rather than hardcoded inside React components:

| File | What to edit |
| :--- | :--- |
| `src/data/profile.ts` | Name, headline, subline, hero metric chips, education entries, LinkedIn/GitHub/LeetCode URLs, `FORMSPREE_FORM_ID`, `PLAUSIBLE_DOMAIN`, `SITE_URL`, and the 3 "More on GitHub" repos. |
| `src/data/projects.ts` | The 5 featured projects (`agent-eval-gate`, `ticket-to-json-distillation`, `verdict`, `recommendation-systems`, `physics-rag-chatbot`), filters, results tables, caveats, and repo links. |
| `src/data/skills.ts` | The 4 Engineering Approach cards and grouped Skills list. |
| `src/data/activity.ts` | Fallback snapshots for GitHub Activity and verified LeetCode stats (used when build-time fetches fail or time out). |

### Build-Time Data Fetching (Zero Client Tokens)

- **`src/lib/github.ts`** queries the public GitHub REST API (`api.github.com/users/lezcore1-max`) for public repo count and non-fork language breakdown, plus `github-contributions-api.jogruber.de/v4/lezcore1-max?y=last` for the 52-week contribution heatmap. Falls back cleanly if offline or rate-limited.
- **`src/lib/leetcode.ts`** optionally refreshes the total solved count from `alfa-leetcode-api.onrender.com` with a short timeout and falls back to the verified static snapshot. Global rank is intentionally never fetched or shown.

### Optional Environment Variables

| Variable | Purpose | Default |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for `sitemap.xml`, `robots.txt`, Open Graph, and JSON-LD | `https://lezcore1-max.github.io` |
| `NEXT_PUBLIC_BASE_PATH` | Subpath for GitHub Pages project sites (e.g., `/portfolio`) | `""` (empty) |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Enables Plausible analytics when set (disabled by default) | `""` (disabled) |

## Deploying

### Vercel (Zero Config)
1. Push this repository to GitHub.
2. Import it in [Vercel](https://vercel.com/new) (Framework Preset: **Next.js**).
3. Optionally set `NEXT_PUBLIC_SITE_URL` to your custom domain or `.vercel.app` URL.
4. Click **Deploy** — Vercel serves the static `./out` export globally.

### GitHub Pages (Included Workflow)
1. Push to `main`.
2. In GitHub **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` runs `npm run build` with the right `NEXT_PUBLIC_BASE_PATH` and deploys `./out` automatically.

## Before Publishing — Optional Follow-Ups

- [ ] *(Optional)* Replace `public/resume.pdf` whenever you update your PDF résumé (currently serves your uploaded PDF verbatim).
- [ ] *(Optional)* Update the Mermaid diagram in the separate `physics-rag-chatbot-web` repo README to match the confirmed `0.42` threshold / `25`-question suite.
- [ ] *(Optional)* Set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` to enable privacy-friendly analytics.
- [ ] *(Optional)* Copy `out/opengraph-image` to `public/og.png` if GitHub Pages serves the extensionless PNG without `image/png`.

### Confirmed Settings
- Résumé PDF: `public/resume.pdf` (user's uploaded PDF, verbatim)
- Phone: `+91 9119395097` (displayed on Contact, `/resume/`, and JSON-LD)
- Graduation year: `2028` (IIT Roorkee, B.Tech)
- Email: `vanshiitrk@gmail.com`
- Formspree ID: `mrpkylza`
- LinkedIn: `https://www.linkedin.com/in/vansh-sharma-b97aa2319/`
- Deployment domain (`SITE_URL`): `https://lezcore1-max.github.io`
- Physics RAG threshold: `0.42` cosine (`25`-question suite)
- Recommendation Systems repo: `https://github.com/lezcore1-max/neflis`
