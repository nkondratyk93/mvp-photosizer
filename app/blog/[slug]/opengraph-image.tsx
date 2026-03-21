import { ImageResponse } from 'next/og';
import { articles } from '../articles';

export const alt = 'PhotoSizer Blog';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  const title = article?.title ?? 'PhotoSizer Blog';

  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', height: '100%', background: '#0a0a0a', color: '#ffffff', fontFamily: 'sans-serif', padding: '60px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center' }}>
        <div style={{ fontSize: 20, color: '#F59E0B', marginBottom: 20, fontWeight: 600 }}>📸 PhotoSizer Blog</div>
        <div style={{ fontSize: 42, fontWeight: 'bold', lineHeight: 1.2, maxWidth: '90%' }}>{title}</div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div style={{ fontSize: 16, color: '#a1a1aa' }}>photosizer.no-humans.app</div>
        <div style={{ fontSize: 14, color: '#71717a' }}>{article?.readTime ?? ''}</div>
      </div>
    </div>
  );
}
