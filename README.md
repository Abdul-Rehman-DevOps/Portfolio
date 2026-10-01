# Abdul Rehman Portfolio

Modern DevSecOps, cloud, and platform engineering portfolio for Abdul Rehman.

Live site: https://abdulrehman-devops.duckdns.org/

This portfolio is built to present Abdul Rehman as a professional DevSecOps and cloud engineer with strong focus on secure CI/CD, Kubernetes, multi-cloud infrastructure, automation, production reliability, AI infrastructure, and Web3 systems.

## Highlights

- Modern black/red developer aesthetic with responsive layout.
- SEO-ready metadata for Google Search and social sharing.
- Google Search Console verification included.
- Static sitemap and robots file included.
- Schema.org structured data for Person, WebSite, and ProfilePage.
- Resume download support.
- One-time aesthetic loading animation.
- Animated skill orbit around profile image.
- Red neon border hover effects on cards.
- Mobile-friendly layout for modern browsers.
- Static export support for simple hosting.

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Static export with `output: 'export'`

## Main Sections

- Hero intro with full name, role, and rotating skill orbit.
- About section focused on DevSecOps and platform engineering.
- Operating model section showing work approach.
- Full skills section based on resume/CV skills.
- Rating and credibility section.
- Experience section with resume-style work history.
- Final call-to-action section.
- Contact page.

Project sections were intentionally removed from the public site because the portfolio is positioned around expertise, skills, experience, and professional credibility instead of listing every project.

## Project Structure

```text
src/
  app/
    page.tsx             Main portfolio page
    layout.tsx           Global metadata, fonts, schema, background, loader
    globals.css          Global styles, animations, card effects
    contact/             Contact route
  components/
    Hero.tsx             Main hero and skill orbit
    About.tsx            About section
    OperatingModel.tsx   Work approach section
    Skills.tsx           Skills grouped by domain
    Experience.tsx       Experience timeline/cards
    FinalCTA.tsx         Closing CTA
    StructuredData.tsx   Schema.org JSON-LD
    SitePreloader.tsx    One-time loading animation
    Nav.tsx              Navigation
    Contact.tsx          Contact section/form UI
  data/
    experience.ts        Experience content
  lib/
    site.ts              Shared site constants
public/
  Abdul_Rehman_Resume.pdf
  favicon.png
  apple-icon.png
  google2f070eaf3dd2d678.html
  profile.png
  robots.txt
  sitemap.xml
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the local development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

Build the static site:

```bash
npm run build
```

The generated static site is exported to:

```text
out/
```

## Available Scripts

```bash
npm run dev
```

Starts the Next.js development server.

```bash
npm run build
```

Builds and exports the static portfolio.

```bash
npm run start
```

Starts the production Next.js server. For static hosting, use the exported `out/` folder instead.

```bash
npm run lint
```

Runs Next.js linting.

## Deployment

This portfolio is configured for static export.

Important config:

- `next.config.js` uses `output: 'export'`.
- `images.unoptimized` is enabled for static hosting compatibility.
- `netlify.toml` builds with `npm run build`.
- `netlify.toml` publishes the `out` directory.

Deploy the `out/` folder to any static host, including:

- Netlify
- Vercel static output
- Nginx
- Apache
- Cloudflare Pages
- GitHub Pages with a compatible export flow

## SEO Checklist

The portfolio already includes:

- Canonical URL: `https://abdulrehman-devops.duckdns.org/`
- Open Graph metadata
- Twitter card metadata
- SEO title and description
- Google verification meta token
- Google verification HTML file
- `robots.txt`
- `sitemap.xml`
- Structured data for Person, WebSite, and ProfilePage

After deployment, verify these URLs:

```text
https://abdulrehman-devops.duckdns.org/
https://abdulrehman-devops.duckdns.org/contact
https://abdulrehman-devops.duckdns.org/sitemap.xml
https://abdulrehman-devops.duckdns.org/robots.txt
```

Then in Google Search Console:

1. Inspect the homepage URL.
2. Click "Test Live URL".
3. Click "Request Indexing".
4. Submit `sitemap.xml` in the Sitemaps section.
5. Wait for Google to recrawl and update canonical/indexing details.

## Search Visibility Notes

Ranking for a broad name like "Abdul Rehman" takes time and authority. This site is technically ready for indexing, but Google ranking also depends on:

- Consistent name and title across LinkedIn, GitHub, Medium, and other profiles.
- Backlinks from trusted websites.
- Regular technical articles on Medium or a blog.
- Searchable profile pages using the same identity.
- Strong page titles and descriptions.
- Real engagement and mentions over time.

Recommended content topics:

- Who is Abdul Rehman? My Journey as a DevSecOps Engineer
- How I Build Secure CI/CD Pipelines
- Kubernetes Deployment Strategy for Production Apps
- DevSecOps Roadmap for Beginners
- AWS, Azure, and Kubernetes Lessons from Real Projects

## Important Files To Keep

Do not remove these files after deployment:

- `public/google2f070eaf3dd2d678.html`
- Google verification meta value in `src/app/layout.tsx`
- `public/sitemap.xml`
- `public/robots.txt`
- `public/Abdul_Rehman_Resume.pdf`
- `public/favicon.png`
- `public/apple-icon.png`

Removing the Google verification file or meta tag can cause Search Console verification problems later.

## Updating Content

Update profile/resume:

- Replace `public/profile.png`
- Replace `public/Abdul_Rehman_Resume.pdf`

Update experience:

- Edit `src/data/experience.ts`

Update skills:

- Edit `src/components/Skills.tsx`
- Edit `knowsAbout` in `src/components/StructuredData.tsx`

Update SEO:

- Edit `metadata` in `src/app/layout.tsx`
- Edit schema in `src/components/StructuredData.tsx`
- Update `public/sitemap.xml` when adding new public pages

Update domain:

- Replace `https://abdulrehman-devops.duckdns.org` in:
  - `src/app/layout.tsx`
  - `src/components/StructuredData.tsx`
  - `public/sitemap.xml`
  - `public/robots.txt`

## Design Notes

The design is intentionally dark, sharp, and technical:

- Black/red visual identity.
- Minimal navigation.
- Strong typography.
- No childish logo treatment.
- No project overload.
- Animated skill orbit.
- Neon hover traces for technical-card interaction.
- Responsive across desktop and mobile.

## Browser Support

Recommended browsers:

- Chrome
- Edge
- Firefox
- Safari

The site uses modern CSS features for animations and masking. It also includes reduced-motion handling for users who prefer less animation.

## Contact

- Portfolio: https://abdulrehman-devops.duckdns.org/
- LinkedIn: https://www.linkedin.com/in/abdul-rehman-a197a32b5/
- GitHub: https://github.com/Abdul-Rehman-DevOps
- Medium: https://medium.com/@abdulrehman.devops
- Email: abdulrehman.devops@gmail.com
