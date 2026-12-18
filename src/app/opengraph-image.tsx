import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Abdul Rehman, Senior DevOps & DevSecOps Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Social preview card in the site's look: paper, ink, a status line and the month strip. */
export default function OpenGraphImage() {
  const bars = Array.from({ length: 50 }, (_, i) => i);
  const color = (i: number) => (i < 10 ? '#C9C4B8' : i < 29 ? '#9A958A' : i < 39 ? '#5C5A60' : i < 49 ? '#111113' : '#2D4BFF');
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: '#F4F2ED', padding: '64px 72px', color: '#111113', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '2px solid #111113', borderBottom: '1px solid #DAD6CC', padding: '14px 0', fontSize: 22, color: '#3A3A3F' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: '#148A4C' }} />
            All systems operational
          </div>
          <div>abdulrehman.cz</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 56 }}>
          <div style={{ fontSize: 132, fontWeight: 700, letterSpacing: -6, lineHeight: 0.9 }}>Abdul Rehman</div>
          <div style={{ fontSize: 44, marginTop: 28, letterSpacing: -1, display: 'flex' }}>
            Senior DevOps <span style={{ color: '#2D4BFF', margin: '0 14px' }}>&amp;</span> DevSecOps Engineer
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 5, height: 70, marginTop: 'auto' }}>
          {bars.map((i) => (
            <div key={i} style={{ flex: 1, height: '100%', borderRadius: 4, background: color(i) }} />
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, fontSize: 20, color: '#6B6A70' }}>
          <span>AWS · Azure · GCP · Kubernetes · Terraform · GitOps</span>
          <span>Islamabad, Pakistan</span>
        </div>
      </div>
    ),
    size,
  );
}
