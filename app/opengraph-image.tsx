import { ImageResponse } from 'next/og';

// The preview picture shown when the site link is shared (WhatsApp, X, LinkedIn, Google).
export const dynamic = 'force-static';
export const alt = 'NV Crafts — Mobile games & apps people love';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background:
            'radial-gradient(700px 500px at 85% 15%, rgba(37,99,235,0.35), transparent 65%), radial-gradient(600px 420px at 10% 90%, rgba(56,189,248,0.3), transparent 65%), linear-gradient(160deg, #eaf1ff 0%, #f4f7ff 45%, #ffffff 100%)',
          color: '#0f172a',
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 700, color: '#2563eb', marginBottom: 24 }}>NV Crafts</div>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.03em' }}>Simple apps and games</div>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.03em', display: 'flex' }}>
          people&nbsp;<span style={{ color: '#2563eb' }}>love to use.</span>
        </div>
      </div>
    ),
    size,
  );
}
