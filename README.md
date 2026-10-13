# Abdul Rehman Portfolio   

Premium DevOps / DevSecOps / Cloud engineering portfolio for **Abdul Rehman**.

**Live site:** [https://www.abdulrehman.cz](https://www.abdulrehman.cz)

Built to present a senior platform engineer focused on secure CI/CD, Kubernetes, multi-cloud infrastructure, GitOps, observability, AI workloads, and Web3 systems — with an interactive terminal shell and a production-grade contact flow.

## Highlights

- Dark black / deep-red technical aesthetic with responsive layout
- Infrastructure-inspired system initialization loader (one-time per session)
- Interactive inline **Shell** (CLI) between Hero and About — open from Hero or Nav, restore scroll on close
- Hero with typewriter name, role hierarchy, and animated skill orbit around the profile image
- Resume-aligned About, Skills, Experience, and Projects sections
- Contact page with SMTP API (`nodemailer`), owner notification + sender confirmation emails
- SEO metadata, Open Graph / Twitter cards, sitemap, robots, and Schema.org structured data
- Google Search Console verification support
- Resume download (`Abdul_Rehman_Resume.pdf`)
- `prefers-reduced-motion` handling for animations and loader timing

## Tech Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 14 (App Router) |
| UI | React 18, TypeScript, Tailwind CSS |
| Email | Nodemailer + `/api/contact` (Node runtime) |
| Hosting target | Node-capable host (`next start` / Vercel) — **not** static `output: 'export'` (API routes require a server) |

## Main Sections

1. **Loader** — production-style init sequence (core, paths, status steps, progress), then fades into the site  
2. **Hero** — name, role, summary CTAs (Contact, Download Resume, Shell), skill orbit + profile image  
3. **Shell** (on demand) — expandable terminal in page flow; not a modal/overlay  
4. **About** — professional narrative aligned with the resume  
5. **Operating model** — how work is approached  
6. **Skills** — domain-grouped capabilities from resume data  
7. **Rating / credibility**  
8. **Experience** — resume-style history  
9. **Projects** — selected work highlights  
10. **Final CTA** + footer  
11. **Contact** (`/contact`) — form → `/api/contact`

### Interactive Shell

Open from the Hero **Shell** button or Nav **Shell**. Same shared state (`ShellProvider`).

- Smooth scroll to `#portfolio-shell` on open  
- Close via **Close Shell** or `quit` / `exit` restores the exact pre-open scroll position  
- Commands include: `help`, `whoami`, `about`, `skills`, `experience`, `projects`, `resume`, `contact`, `neofetch`, `date`, `clear`, `quit`, plus a few easter eggs  

## Project Structure

```text
src/
  app/
    page.tsx                 Home (Hero → CTA sections)
    layout.tsx               Metadata, fonts, ShellProvider, background, loader
    globals.css              Theme, animations, loader, orbit, card effects
    contact/                 Contact page + layout
    api/contact/route.ts     SMTP contact API (Node)
  components/
    SitePreloader.tsx        System initialization loader
    Nav.tsx                  Fixed nav (incl. Shell + Resume)
    Hero.tsx                 Hero + inline Shell mount (#portfolio-shell)
    ShellProvider.tsx        Shared open/close + scroll capture/restore
    TerminalShell.tsx        Expandable terminal UI + commands
    About.tsx / Skills.tsx / Experience.tsx / Projects.tsx
    OperatingModel.tsx / Rating.tsx / FinalCTA.tsx
    StructuredData.tsx       Schema.org JSON-LD
    Reveal.tsx               Scroll reveal
    WhatsAppButton.tsx / CursorFollower.tsx / BlockchainBackground.tsx
  data/
    experience.ts / skills.ts / projects.ts
  lib/
    site.ts                  Profile, resume paths, social links
    emailTemplates.ts        Contact email HTML
  hooks/
    useInView.ts
public/
  Abdul_Rehman_Resume.pdf
  profile.png
  favicon.png / apple-icon.png
  robots.txt / sitemap.xml
  google2f070eaf3dd2d678.html
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or the port Next prints if 3000 is busy).

### Contact API (local / production)

Set SMTP-related env vars for `/api/contact` (see `src/app/api/contact/route.ts`), for example:

- SMTP host / port / user / pass (or your provider’s equivalents)
- Optional `SITE_URL` (defaults to `https://www.abdulrehman.cz`)

Without valid mail credentials, the contact form cannot send mail.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Run production server (needed for API routes) |
| `npm run lint` | Next.js ESLint |

## Deployment

This app uses a **Node server** for the contact API. Prefer:

- **Vercel** / similar Node hosts, or  
- `npm run build && npm run start` behind Nginx/Caddy  

`images.unoptimized` is enabled for flexible image hosting.

> Note: `netlify.toml` still references a static `out/` publish directory from an older export setup. Prefer a Node/Vercel-style deploy if you need the live contact form.

## SEO

Already included:

- Canonical / metadata base: `https://www.abdulrehman.cz`
- Open Graph + Twitter card metadata
- `robots.txt` + `sitemap.xml`
- Structured data (Person, WebSite, ProfilePage)
- Google verification HTML + meta support

After deploy, verify:

```text
https://www.abdulrehman.cz/
https://www.abdulrehman.cz/contact
https://www.abdulrehman.cz/sitemap.xml
https://www.abdulrehman.cz/robots.txt
```

Then request indexing and submit the sitemap in Google Search Console.

## Updating Content

| What | Where |
| --- | --- |
| Profile / copy constants | `src/lib/site.ts` |
| Experience | `src/data/experience.ts` |
| Skills | `src/data/skills.ts` (+ hero orbit list in `Hero.tsx` if needed) |
| Projects | `src/data/projects.ts` |
| Resume PDF | `public/Abdul_Rehman_Resume.pdf` |
| Profile image | `public/profile.png` |
| SEO / domain | `src/app/layout.tsx`, `StructuredData.tsx`, `public/sitemap.xml`, `public/robots.txt` |
| Shell commands | `src/components/TerminalShell.tsx` |
| Loader visuals | `src/components/SitePreloader.tsx`, loader styles in `globals.css` |
| Email copy | `src/lib/emailTemplates.ts` |

## Design Notes

- Black / near-black base, deep red accents, technical mono labels
- Loader mimics infrastructure coming online (not a generic spinner)
- Shell lives in document flow between Hero and About when open
- Strong display typography for name; secondary role hierarchy under it
- Responsive: orbit, shell, and loader simplify on smaller screens
- Respects `prefers-reduced-motion`

## Browser Support

Chrome, Edge, Firefox, Safari (modern versions). Reduced-motion users get shorter loader timing and disabled decorative animations.

## Contact

- Portfolio: [https://www.abdulrehman.cz](https://www.abdulrehman.cz)
- LinkedIn: [abdul-rehman-a197a32b5](https://www.linkedin.com/in/abdul-rehman-a197a32b5/)
- GitHub: [Abdul-Rehman-DevOps](https://github.com/Abdul-Rehman-DevOps)
- Medium: [abdulrehman.devops](https://medium.com/@abdulrehman.devops)
- Email: abdulrehman.devops@gmail.com
