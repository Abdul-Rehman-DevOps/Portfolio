import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Abdul Rehman, Senior DevOps, DevSecOps and Cloud Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Social preview in the site's black-and-red look. */
export default function OpenGraphImage() {
  const tags = ['Kubernetes', 'Terraform', 'GitOps', 'DevSecOps', 'AWS', 'Azure', 'GCP'];
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '72px 80px',
          color: '#f4f1f0',
          fontFamily: 'sans-serif',
          backgroundColor: '#070707',
          backgroundImage: 'radial-gradient(circle at 85% 15%, rgba(239,29,29,.38), rgba(7,7,7,0) 55%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 56, height: 56, borderRadius: 28, background: '#ef1d1d', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 800 }}>AR</div>
          <div style={{ fontSize: 24, color: '#a59f9d', letterSpacing: 4, textTransform: 'uppercase' }}>abdulrehman.cz</div>
        </div>
        <div style={{ display: 'flex', marginTop: 40, fontSize: 104, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>
          Hi, I’m <span style={{ color: '#ef1d1d', marginLeft: 28 }}>Abdul Rehman</span>
        </div>
        <div style={{ marginTop: 24, fontSize: 40, fontWeight: 700, color: '#ef1d1d' }}>Senior DevOps / DevSecOps / Cloud Engineer</div>
        <div style={{ display: 'flex', gap: 12, marginTop: 44 }}>
          {tags.map((t) => (
            <div key={t} style={{ display: 'flex', padding: '10px 20px', borderRadius: 999, border: '1px solid rgba(255,255,255,.2)', fontSize: 22, color: '#e6e0de' }}>
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
