import { ImageResponse } from 'next/og'

export const size = { width: 32, height: 32 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        {/* Bordure or */}
        <div style={{
          position: 'absolute',
          inset: 1,
          border: '1px solid #0A7D5C',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          {/* Lettre D stylisée */}
          <div style={{
            fontFamily: 'serif',
            fontSize: 18,
            fontWeight: 900,
            background: 'linear-gradient(135deg, #12B886, #0A7D5C)',
            backgroundClip: 'text',
            color: '#0A7D5C',
            letterSpacing: '-1px',
          }}>
            D
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}