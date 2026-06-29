'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Activity, Thermometer, MapPin, Wifi } from 'lucide-react'

/* A living vitals monitor — the product, as the hero visual.
   Numbers drift every 2s so it feels like a real telemetry feed. */
export default function HeroVisual({ onClick }: { onClick?: () => void }) {
  const [bpm, setBpm]   = useState(41)
  const [temp, setTemp] = useState(37.6)
  const [steps, setSteps] = useState(2480)

  useEffect(() => {
    const id = setInterval(() => {
      setBpm(b => Math.max(36, Math.min(46, Math.round(b + (Math.random() - 0.5) * 4))))
      setTemp(t => +(Math.max(37.2, Math.min(38.1, t + (Math.random() - 0.5) * 0.2))).toFixed(1))
      setSteps(s => s + Math.floor(Math.random() * 7))
    }, 2000)
    return () => clearInterval(id)
  }, [])

  const metrics = [
    { Icon: Activity,    label: 'Heart rate', value: `${bpm}`,      unit: 'bpm',  color: '#0ABFBF' },
    { Icon: Thermometer, label: 'Body temp',  value: `${temp}`,     unit: '°C',   color: '#C9A84C' },
    { Icon: MapPin,      label: 'Location',   value: 'Al Dhafra',   unit: 'live', color: '#0ABFBF' },
    { Icon: Wifi,        label: 'Signal',     value: 'LoRa',        unit: '10km', color: '#0ABFBF' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      whileHover={onClick ? { y: -4 } : undefined}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      aria-label={onClick ? 'Open the live app demo' : undefined}
      style={{ position: 'relative', width: '100%', maxWidth: 420, perspective: 1000, cursor: onClick ? 'pointer' : 'default' }}
    >
      {/* Glow halo behind card */}
      <div className="halo-spin" style={{ position: 'absolute', inset: -2, borderRadius: 28, background: 'conic-gradient(from 0deg, transparent, rgba(10,191,191,0.5), transparent 40%, rgba(201,168,76,0.35), transparent 70%)', filter: 'blur(14px)', opacity: 0.7 }} />

      {/* Tap hint */}
      {onClick && (
        <div style={{ position: 'absolute', top: -12, right: 14, zIndex: 2, display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 12px', borderRadius: 999, background: '#0ABFBF', color: '#000', fontSize: 10, fontWeight: 800, letterSpacing: '0.04em', textTransform: 'uppercase', boxShadow: '0 6px 20px rgba(10,191,191,0.4)' }}>
          Tap to explore →
        </div>
      )}

      {/* The monitor card */}
      <div style={{ position: 'relative', background: 'rgba(8,10,11,0.82)', backdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 26, padding: 24, boxShadow: '0 40px 100px rgba(0,0,0,0.7)' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ position: 'relative', width: 38, height: 38, borderRadius: 12, background: 'linear-gradient(135deg, #0ABFBF, #066) ', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🐪</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>Noor</div>
              <div style={{ fontSize: 10, color: '#0ABFBF', fontWeight: 600, letterSpacing: '0.05em' }}>RACING · 4 yrs</div>
            </div>
          </div>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 10, fontWeight: 700, color: '#0ABFBF', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            <span className="live-pulse" style={{ width: 7, height: 7, borderRadius: 999, background: '#0ABFBF', boxShadow: '0 0 8px #0ABFBF' }} />
            Live
          </span>
        </div>

        {/* ECG waveform */}
        <div style={{ position: 'relative', height: 96, borderRadius: 16, background: 'linear-gradient(180deg, rgba(10,191,191,0.06), transparent)', border: '1px solid rgba(10,191,191,0.12)', overflow: 'hidden', marginBottom: 16 }}>
          <svg viewBox="0 0 500 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
            <defs>
              <linearGradient id="ecgFade" x1="0" x2="1">
                <stop offset="0" stopColor="#0ABFBF" stopOpacity="0" />
                <stop offset="0.5" stopColor="#0ABFBF" stopOpacity="1" />
                <stop offset="1" stopColor="#0ABFBF" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* baseline */}
            <line x1="0" y1="50" x2="500" y2="50" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            {/* heartbeat path, repeated to fill */}
            <path className="ecg-path"
              d="M0,50 L60,50 L70,50 L80,20 L90,80 L100,50 L160,50 L180,50 L190,38 L200,62 L210,50 L270,50 L280,50 L290,20 L300,80 L310,50 L370,50 L390,50 L400,38 L410,62 L420,50 L480,50 L500,50"
              fill="none" stroke="url(#ecgFade)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ position: 'absolute', bottom: 8, left: 12, fontSize: 9, fontWeight: 700, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>ECG · Sinus rhythm</div>
        </div>

        {/* Metrics grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
          {metrics.map(m => (
            <div key={m.label} style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, padding: '12px 14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                <m.Icon size={12} color={m.color} />
                <span style={{ fontSize: 9, fontWeight: 700, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{m.label}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                <span style={{ fontSize: 22, fontWeight: 900, color: '#fff', letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums' }}>{m.value}</span>
                <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', fontWeight: 600 }}>{m.unit}</span>
              </div>
            </div>
          ))}
        </div>

        {/* AI status bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderRadius: 14, background: 'rgba(10,191,191,0.08)', border: '1px solid rgba(10,191,191,0.2)' }}>
          <span className="live-pulse" style={{ width: 8, height: 8, borderRadius: 999, background: '#0ABFBF', flexShrink: 0 }} />
          <span style={{ fontSize: 12, color: '#fff', fontWeight: 600 }}>AI baseline normal</span>
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginLeft: 'auto', fontVariantNumeric: 'tabular-nums' }}>{steps.toLocaleString()} steps</span>
        </div>
      </div>
    </motion.div>
  )
}
