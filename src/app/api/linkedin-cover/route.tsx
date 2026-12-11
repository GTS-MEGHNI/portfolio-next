import { ImageResponse } from 'next/og'
import { SITE } from '@/lib/constants'

// LinkedIn profile cover (background) photo size.
const size = { width: 1584, height: 396 }

// Rack units drawn in the left column, colored by kind of work as on the site.
// LinkedIn places the profile photo over the bottom-left, so nothing here carries text.
const UNITS = ['#1f3fbf', '#1f3fbf', '#b93d0b', '#8a5b00', '#0d6f67', '#33393f', '#33393f'] as const

export function GET(): ImageResponse {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', background: '#f7f8f8' }}>
      <div
        style={{
          width: 420,
          height: '100%',
          background: '#262b30',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 8,
          padding: '0 48px',
        }}
      >
        {UNITS.map((color, i) => (
          <div
            key={i}
            style={{ display: 'flex', alignItems: 'center', gap: 14, height: 36, background: '#33393f', borderRadius: 2, padding: '0 14px' }}
          >
            <div style={{ width: 10, height: 10, borderRadius: 5, background: i < 5 ? '#14a44d' : '#8d969d' }} />
            <div style={{ flex: 1, height: 8, borderRadius: 1, background: color }} />
          </div>
        ))}
      </div>
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 72px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: '#14a44d' }} />
          <p style={{ color: '#4f5961', fontSize: 24, margin: 0 }}>Available for full-time remote roles</p>
        </div>
        <p style={{ color: '#1f3fbf', fontSize: 44, fontWeight: 700, margin: '18px 0 0', textTransform: 'uppercase' }}>
          Engineering Manager
        </p>
        <p style={{ color: '#14181b', fontSize: 32, margin: '8px 0 0' }}>CTO @ Sadeem Informatique</p>
        <p style={{ color: '#4f5961', fontSize: 24, margin: '28px 0 0' }}>
          Solution architecture · DevOps · CI/CD · Observability · {SITE.url.replace('https://', '')}
        </p>
      </div>
    </div>,
    size,
  )
}
