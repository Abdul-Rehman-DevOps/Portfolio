/** @type {import('next').NextConfig} */
const nextConfig = {
  // Contact API uses Node SMTP. Deploy with Vercel or `next start` (not static `out/`).
  trailingSlash: false,
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
