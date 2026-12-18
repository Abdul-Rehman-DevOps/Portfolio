/** @type {import('next').NextConfig} */

// The site is one page now; old page addresses land on the matching section.
const OLD = [
  ['/about', '/#about'],
  ['/experience', '/#experience'],
  ['/stack', '/#stack'],
  ['/work', '/#work'],
  ['/work/:slug*', '/#work'],
  ['/contact', '/#contact'],
];

const nextConfig = {
  // Contact API uses Node SMTP. Deploy with Vercel or `next start` (not static `out/`).
  trailingSlash: false,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return OLD.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

module.exports = nextConfig;
