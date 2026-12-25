import { ImageResponse } from 'next/og'
import { COMPANY, SITE } from '@/lib/constants'

// LinkedIn profile cover (background) photo size.
const size = { width: 1584, height: 396 }

export function GET(): ImageResponse {
  return new ImageResponse(
    // LinkedIn places the profile photo over the bottom left, so the text starts well to its right.
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 20,
        background: '#0a2a5e',
        color: '#ffffff',
        paddingLeft: 520,
      }}
    >
      <div style={{ display: 'flex', fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>{SITE.role}</div>
      <div style={{ display: 'flex', fontSize: 40 }}>{COMPANY.name}</div>
      <div style={{ display: 'flex', fontSize: 26, color: '#8fb8f5' }}>{SITE.url.replace('https://', '')}</div>
    </div>,
    size,
  )
}
