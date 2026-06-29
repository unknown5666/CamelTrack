'use client'

import { useEffect, useState } from 'react'

export const SCREEN_W = 366
export const SCREEN_H = 792

/* iPhone-15-Pro-style shell. Children render inside the screen, below the
   status bar. Status bar shows a live clock; Dynamic Island + home indicator
   complete the illusion. */
export default function PhoneFrame({ children }: { children: React.ReactNode }) {
  const [time, setTime] = useState('')

  useEffect(() => {
    const fmt = () => {
      const d = new Date()
      let h = d.getHours() % 12; if (h === 0) h = 12
      setTime(`${h}:${String(d.getMinutes()).padStart(2, '0')}`)
    }
    fmt()
    const id = setInterval(fmt, 10000)
    return () => clearInterval(id)
  }, [])

  return (
    <div
      style={{
        width: SCREEN_W + 24, height: SCREEN_H + 24, padding: 12,
        borderRadius: 64, position: 'relative',
        background: 'linear-gradient(145deg, #2a2c2e 0%, #0c0d0e 45%, #1a1b1d 100%)',
        boxShadow: '0 2px 0 rgba(255,255,255,0.12) inset, 0 0 0 2px #000, 0 50px 120px rgba(0,0,0,0.7), 0 0 80px rgba(10,191,191,0.08)',
      }}
    >
      {/* Screen */}
      <div style={{ position: 'relative', width: SCREEN_W, height: SCREEN_H, borderRadius: 52, overflow: 'hidden', background: '#000' }}>

        {/* Status bar */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 54, zIndex: 30, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', pointerEvents: 'none' }}>
          <span style={{ fontSize: 15, fontWeight: 700, color: '#fff', letterSpacing: '0.02em', fontVariantNumeric: 'tabular-nums' }}>{time}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            {/* signal */}
            <svg width="18" height="12" viewBox="0 0 18 12" fill="#fff"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2.5" width="3" height="9.5" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
            {/* wifi */}
            <svg width="17" height="12" viewBox="0 0 17 12" fill="none"><path d="M8.5 2.2c2.6 0 5 1 6.8 2.7l-1.4 1.5A7.6 7.6 0 0 0 8.5 4.3 7.6 7.6 0 0 0 3.1 6.4L1.7 4.9A9.7 9.7 0 0 1 8.5 2.2Z" fill="#fff"/><path d="M8.5 6c1.4 0 2.7.5 3.7 1.5l-1.5 1.5a3 3 0 0 0-4.4 0L4.8 7.5A5.2 5.2 0 0 1 8.5 6Z" fill="#fff"/><circle cx="8.5" cy="10.4" r="1.5" fill="#fff"/></svg>
            {/* battery */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <div style={{ width: 24, height: 12, borderRadius: 4, border: '1.5px solid rgba(255,255,255,0.5)', padding: 1.5 }}>
                <div style={{ width: '82%', height: '100%', borderRadius: 1.5, background: '#fff' }} />
              </div>
              <div style={{ width: 1.5, height: 4, borderRadius: 1, background: 'rgba(255,255,255,0.5)' }} />
            </div>
          </div>
        </div>

        {/* Dynamic Island */}
        <div style={{ position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)', width: 118, height: 34, borderRadius: 20, background: '#000', zIndex: 31, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 12 }}>
          <div style={{ width: 9, height: 9, borderRadius: 999, background: '#0b0c0d', boxShadow: '0 0 0 1.5px rgba(255,255,255,0.06)' }} />
        </div>

        {/* App content */}
        <div style={{ position: 'absolute', top: 54, left: 0, right: 0, bottom: 0 }}>
          {children}
        </div>

        {/* Home indicator */}
        <div style={{ position: 'absolute', bottom: 9, left: '50%', transform: 'translateX(-50%)', width: 134, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.32)', zIndex: 40, pointerEvents: 'none' }} />
      </div>
    </div>
  )
}
