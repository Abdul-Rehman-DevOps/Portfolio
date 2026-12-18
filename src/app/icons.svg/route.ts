import { ICONS } from '@/data/icons';
import { GLYPH } from '@/data/portfolio';

/** One SVG sprite with every logo and glyph, built at deploy time and cached by the browser. */
export const dynamic = 'force-static';

export function GET() {
  const logos = Object.entries(ICONS)
    .map(([slug, [d]]) => `<symbol id="i-${slug}" viewBox="0 0 24 24"><path fill="currentColor" d="${d}"/></symbol>`)
    .join('');
  const glyphs = Object.entries(GLYPH)
    .map(([k, body]) => `<symbol id="g-${k}" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</g></symbol>`)
    .join('');
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg">${logos}${glyphs}</svg>`, {
    headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800' },
  });
}
