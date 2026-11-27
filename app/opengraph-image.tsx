import { ImageResponse } from 'next/og'

export const dynamic = 'force-static'
export const alt = 'Rudraditya Thakur — Portfolio'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 84px',
        color: '#f2f0eb',
        backgroundColor: '#090909',
        backgroundImage: 'radial-gradient(circle at 1px 1px, #252525 1px, transparent 0)',
        backgroundSize: '8px 8px',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', color: '#aaa69e', fontSize: 22 }}>
        <span>Portfolio</span><span>rudraditya21.github.io</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <span style={{ fontSize: 68, fontWeight: 700, letterSpacing: '-3px' }}>Rudraditya Thakur</span>
        <span style={{ marginTop: 22, color: '#aaa69e', fontSize: 30 }}>Open source · Projects · Research</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', color: '#79766f', fontSize: 20 }}>
        <span>Work and selected projects</span><span>rudraditya21.github.io</span>
      </div>
    </div>,
    size,
  )
}
