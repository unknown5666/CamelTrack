'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const camels = [
  { name: 'Noor',  status: 'healthy',  color: '#0ABFBF', hr: 42, temp: 38.2, steps: 4201, dist: 3.2, en: 'All vitals normal. Active grazing detected.',       ar: 'جميع المؤشرات طبيعية' },
  { name: 'Layla', status: 'warn',     color: '#C9A84C', hr: 56, temp: 39.8, steps: 1102, dist: 0.9, en: 'Elevated temp 39.8°C for 3+ h. Vet recommended.',   ar: 'ارتفاع في درجة الحرارة' },
  { name: 'Rania', status: 'critical', color: '#FF3B30', hr: 30, temp: 40.1, steps: 210,  dist: 0.2, en: 'CRITICAL: No movement 5h. Urgent vet needed.',       ar: 'حرج: تدخل طبي عاجل' },
  { name: 'Majid', status: 'healthy',  color: '#0ABFBF', hr: 38, temp: 37.9, steps: 6830, dist: 5.1, en: 'Peak activity. Vitals excellent.',                  ar: 'نشاط ذروة. ممتاز' },
]

const statusLabel: Record<string, string> = { healthy: 'Healthy', warn: 'Warning', critical: 'Critical' }

export default function LiveDashboard() {
  const [active, setActive] = useState(0)
  const [live, setLive]     = useState(camels.map(c => ({ hr: c.hr, temp: c.temp })))
  const [tick, setTick]     = useState(0)

  useEffect(() => {
    const t = setInterval(() => {
      setLive(p => p.map((d, i) => ({
        hr:   Math.round(camels[i].hr   + (Math.random() - 0.5) * 4),
        temp: Math.round((camels[i].temp + (Math.random() - 0.5) * 0.14) * 10) / 10,
      })))
      setTick(n => n + 1)
    }, 3000)
    return () => clearInterval(t)
  }, [])

  const c = camels[active]
  const d = live[active]

  return (
    <div style={{
      width: '100%', maxWidth: 340,
      background: '#080808',
      border: '1px solid #181818',
      borderRadius: 28,
      overflow: 'hidden',
      fontFamily: 'Inter, sans-serif',
    }}>
      {/* Notch bar */}
      <div style={{ display: 'flex', justifyContent: 'center', padding: '16px 0 8px' }}>
        <div style={{ width: 72, height: 4, borderRadius: 2, background: '#1A1A1A' }} />
      </div>

      {/* App header */}
      <div style={{ padding: '8px 20px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #0F0F0F' }}>
        <div>
          <div style={{ fontWeight: 900, fontSize: 15, color: '#fff', letterSpacing: '-0.03em' }}>CamelTrack</div>
          <div style={{ fontSize: 10, fontWeight: 600, color: '#333', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Live Dashboard</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 10px', borderRadius: 999, background: 'rgba(10,191,191,0.07)', border: '1px solid rgba(10,191,191,0.14)' }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: '#0ABFBF', boxShadow: '0 0 6px #0ABFBF', display: 'block' }} />
          <span style={{ fontSize: 10, fontWeight: 800, color: '#0ABFBF', letterSpacing: '0.08em' }}>LIVE</span>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, padding: '14px 16px 0' }}>
        {camels.map((cam, i) => (
          <button key={cam.name} onClick={() => setActive(i)}
            style={{
              flex: 1, padding: '8px 0', borderRadius: 10, fontSize: 11, fontWeight: 700, cursor: 'pointer',
              background: active === i ? `${cam.color}14` : 'transparent',
              color:      active === i ? cam.color         : '#2A2A2A',
              border:     active === i ? `1px solid ${cam.color}28` : '1px solid transparent',
              transition: 'all 0.2s',
            }}>
            {cam.name}
          </button>
        ))}
      </div>

      {/* Status */}
      <div style={{ padding: '14px 16px 0' }}>
        <AnimatePresence mode="wait">
          <motion.div key={active}
            initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            style={{ background: `${c.color}0C`, border: `1px solid ${c.color}22`, borderRadius: 14, padding: '14px 16px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontWeight: 800, fontSize: 14, color: '#fff' }}>{c.name}</span>
              <span style={{ fontSize: 10, fontWeight: 800, padding: '3px 10px', borderRadius: 999, background: c.color, color: c.status === 'critical' ? '#fff' : '#000', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                {statusLabel[c.status]}
              </span>
            </div>
            <p style={{ fontSize: 12, color: '#555', lineHeight: 1.5, marginBottom: 4 }}>{c.en}</p>
            <p style={{ fontSize: 11, color: '#2A2A2A', direction: 'rtl', textAlign: 'right' }} lang="ar">{c.ar}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Metrics 2×2 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, padding: '10px 16px' }}>
        {[
          { label: 'Heart Rate',  value: `${d.hr} bpm`,            icon: '♥', color: '#FF3B30' },
          { label: 'Body Temp',   value: `${d.temp}°C`,             icon: '◈', color: '#0ABFBF' },
          { label: 'Steps',       value: c.steps.toLocaleString(),  icon: '◦', color: '#C9A84C' },
          { label: 'Distance',    value: `${c.dist} km`,            icon: '◎', color: '#444'    },
        ].map(({ label, value, icon, color }) => (
          <div key={label} style={{ background: '#0C0C0C', border: '1px solid #141414', borderRadius: 12, padding: '12px 14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 6 }}>
              <span style={{ fontSize: 10, color }}>{icon}</span>
              <span style={{ fontSize: 9, fontWeight: 700, color: '#333', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{label}</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={`${value}-${tick}`}
                initial={{ opacity: 0.3 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}
                style={{ fontWeight: 900, fontSize: 16, color: '#fff', letterSpacing: '-0.03em' }}
              >
                {value}
              </motion.div>
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* AI insight */}
      <div style={{ margin: '0 16px 16px', padding: '12px 14px', background: 'rgba(10,191,191,0.05)', border: '1px solid rgba(10,191,191,0.1)', borderRadius: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5 }}>
          <span style={{ width: 5, height: 5, borderRadius: 999, background: '#0ABFBF', display: 'block' }} />
          <span style={{ fontSize: 9, fontWeight: 800, color: '#0ABFBF', letterSpacing: '0.1em', textTransform: 'uppercase' }}>AI Insight</span>
        </div>
        <p style={{ fontSize: 11, color: '#ccc', lineHeight: 1.55 }}>{c.en}</p>
      </div>

      {/* Home indicator */}
      <div style={{ display: 'flex', justifyContent: 'center', paddingBottom: 14 }}>
        <div style={{ width: 90, height: 4, borderRadius: 2, background: '#141414' }} />
      </div>
    </div>
  )
}
