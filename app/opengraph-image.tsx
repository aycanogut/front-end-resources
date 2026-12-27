import { ImageResponse } from 'next/og';
import { site } from '@/lib/site';

export const alt = 'Frontend Resources: front-end resources worth your time';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 80,
        background: '#17181b',
        color: '#ececee',
      }}
    >
      <div style={{ fontSize: 36, color: '#ffb35c' }}>{site.name}</div>
      <div style={{ fontSize: 88, lineHeight: 1.1, letterSpacing: -2, maxWidth: 960 }}>Front-end resources worth your time</div>
    </div>,
    size
  );
}
