# Abdul Rehman · Portfolio

Personal site of **Abdul Rehman**, Senior DevOps / DevSecOps / Cloud Engineer.
**Live:** [www.abdulrehman.cz](https://www.abdulrehman.cz)

## Design

One page in black and red (Sora, Inter, JetBrains Mono), alternating dark and light sections.

- **Hero**: name, typed role, round portrait with two counter-rotating orbits of tool logos, network background, career numbers
- **Logo belt**: two rows of tools sliding in opposite directions
- **About**: story, quick facts, operating principles, six areas of work
- **How I deliver**: six-step pipeline with a travelling signal, plus an auto-sliding industries row
- **Experience**: cards that stack on scroll (timeline on phones), with the tech used in each role
- **Stack**: every tool with its logo, filterable by area
- **Terminal**: a small shell (`help`, `whoami`, `skills`, `experience`, `work`, `process`, `contact`)
- **Work**: nine systems in a pinned horizontal slider (swipe on phones)
- **Contact**: SMTP delivery, branded auto-reply, one message per minute
- Smooth scrolling (Lenis), reveal and tilt animations, `prefers-reduced-motion` support
- Old addresses (`/work`, `/experience`, ...) redirect to the matching section

## Content

Content lives in `src/data/experience.ts`, `src/data/skills.ts`, `src/data/portfolio.ts` and `src/lib/site.ts`.
Brand logos come from [Simple Icons](https://simpleicons.org) (CC0) in `src/data/icons.ts` and are served once as `/icons.svg`.

## Stack

Next.js 14 (App Router), React 18, TypeScript, plain CSS (`src/app/globals.css`), `next/font`, Lenis, Nodemailer.
Needs a Node host (Vercel), not a static export, because `/api/contact` sends mail.

## Contact form environment

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=...
SMTP_PASS=...          # Gmail app password, set in Vercel, never commit
CONTACT_TO=...
SITE_URL=https://www.abdulrehman.cz
```

## Scripts

```
npm run dev        # local dev
npm run build      # production build
npm run lint
npm run typecheck
```
