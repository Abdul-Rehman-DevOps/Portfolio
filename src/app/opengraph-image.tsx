import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Abdul Rehman, Senior DevOps & DevSecOps Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Social preview card in the site's look: paper, ink, a status line and the month strip. */
export default function OpenGraphImage() {
  const bars = Array.from({ length: 50 }, (_, i) => i);
  const color = (i: number) => (i < 10 ? '#1A202B' : i < 29 ? '#263040' : i < 39 ? '#3B4A66' : i < 49 ? '#6B93FF' : '#3DDBC4');
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: '#06080C', padding: '64px 72px', color: '#EEF1F6', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '2px solid #3DDBC4', borderBottom: '1px solid #1A202B', padding: '14px 0', fontSize: 22, color: '#AAB2C0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: '#148A4C' }} />
            All systems operational
          </div>
          <div>abdulrehman.cz</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 56 }}>
          <div style={{ fontSize: 132, fontWeight: 700, letterSpacing: -6, lineHeight: 0.9 }}>Abdul Rehman</div>
          <div style={{ fontSize: 44, marginTop: 28, letterSpacing: -1, display: 'flex' }}>
            Senior DevOps <span style={{ color: '#3DDBC4', margin: '0 14px' }}>&amp;</span> DevSecOps Engineer
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 5, height: 70, marginTop: 'auto' }}>
          {bars.map((i) => (
            <div key={i} style={{ flex: 1, height: '100%', borderRadius: 4, background: color(i) }} />
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, fontSize: 20, color: '#737D8F' }}>
          <span>AWS · Azure · GCP · DigitalOcean · Hetzner · on-prem</span>
          <span>Islamabad, Pakistan</span>
        </div>
      </div>
    ),
    size,
  );
}
