# Abdul Rehman · Portfolio

Personal site of **Abdul Rehman**, Senior DevOps & DevSecOps Engineer.
**Live:** [www.abdulrehman.cz](https://www.abdulrehman.cz)

## Design

A "production status page" for a career: warm paper, ink type and one cobalt signal colour, with a full dark theme
(follows the OS, toggle in the nav, remembered per visitor).

- **Status hero**: name, role, profile badge and a live Islamabad clock
- **Career strip**: one bar per month in production since Oct 2022, coloured by employer; grows by itself every month
- **Metrics**: results taken from the resume only
- **Release history**: each role as a versioned release with an expandable changelog
- **Systems**: platforms run in production, each with a small schematic diagram
- **Stack**: 11 categories, keyboard-navigable tabs (a select on phones)
- **Shell**: press `/` or `Ctrl K` for a command palette (`help`, `whoami`, `experience`, `stack`, `contact`, `resume`, `theme`...)
- **Contact** (`/contact`): "open a ticket" form, SMTP delivery, branded auto-reply, one message per minute
- Generated Open Graph image, JSON-LD, sitemap, `prefers-reduced-motion` support, no layout shift from fonts

## Content

All content lives in `src/data/*` and `src/lib/site.ts`. Edit those files to update roles, systems, skills or metrics;
the career strip, shell and structured data update from the same data.

## Stack

Next.js 14 (App Router), React 18, TypeScript, plain CSS (`src/app/globals.css`), `next/font`, Nodemailer.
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
