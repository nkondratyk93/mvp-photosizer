import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'PhotoSizer — Bulk resize product photos for every marketplace';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', background: '#0a0a0a', color: '#ffffff', fontFamily: 'sans-serif', padding: '60px' }}>
      <div style={{ fontSize: 80, marginBottom: 20 }}>🖼️</div>
      <div style={{ fontSize: 48, fontWeight: 'bold', textAlign: 'center', marginBottom: 16 }}>PhotoSizer</div>
      <div style={{ fontSize: 24, color: '#a1a1aa', textAlign: 'center', maxWidth: '80%' }}>Bulk resize product photos for every marketplace</div>
      <div style={{ fontSize: 18, color: '#F59E0B', marginTop: 40 }}>no-humans.app</div>
    </div>
  );
}
