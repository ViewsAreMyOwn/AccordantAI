import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Accordant AI Advisory'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#07111F',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'flex-end',
          padding: '72px 80px',
        }}
      >
        {/* Grid texture */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(#04C6F5 1px, transparent 1px), linear-gradient(90deg, #04C6F5 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            opacity: 0.04,
          }}
        />
        {/* Logo mark */}
        <div
          style={{
            position: 'absolute',
            top: 64,
            left: 80,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 8,
              background: '#04C6F5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 20,
              fontWeight: 700,
              color: '#07111F',
            }}
          >
            A
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span style={{ color: '#FFFFFF', fontSize: 18, fontWeight: 600 }}>Accordant</span>
            <span style={{ color: '#04C6F5', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
              AI Advisory
            </span>
          </div>
        </div>

        {/* Main text */}
        <p style={{ color: '#04C6F5', fontSize: 14, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 20, margin: '0 0 20px 0' }}>
          Independent AI Advisory · United Kingdom
        </p>
        <h1
          style={{
            color: '#FFFFFF',
            fontSize: 52,
            fontWeight: 700,
            lineHeight: 1.1,
            margin: '0 0 24px 0',
            maxWidth: 900,
          }}
        >
          AI strategy, governance and adoption for UK organisations
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 22, margin: 0, maxWidth: 700, lineHeight: 1.4 }}>
          Confidence before speed.
        </p>
      </div>
    ),
    { ...size }
  )
}
