'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { Magnetic } from '@/components/ui/Interactive'
import HeroVisual from '@/components/ui/HeroVisual'

const stats = [
  { value: '30M',   label: 'Camels in GCC' },
  { value: '$534M', label: 'Market size'   },
  { value: '10km',  label: 'LoRa range'    },
  { value: '$0',    label: 'Direct competitors', accent: true },
]

// Arabic 8-point star (Rub el Hizb) tile — authentic GCC geometric motif
const motif = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='84' height='84'%3E%3Cg fill='none' stroke='%230ABFBF' stroke-width='1'%3E%3Crect x='22' y='22' width='40' height='40'/%3E%3Crect x='22' y='22' width='40' height='40' transform='rotate(45 42 42)'/%3E%3C/g%3E%3C/svg%3E"

// Kinetic line reveal — slides each headline line up from a mask
const line = (delay: number) => ({
  initial: { y: '115%' },
  animate: { y: '0%' },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
})

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero({ onCTA, onDemo }: { onCTA: () => void; onDemo: () => void }) {
  const spotRef = useRef<HTMLDivElement>(null)

  return (
    <section
      className="grain"
      onMouseMove={e => {
        if (!spotRef.current || window.innerWidth < 768) return
        spotRef.current.style.background =
          `radial-gradient(560px circle at ${e.clientX}px ${e.clientY}px, rgba(10,191,191,0.08), transparent 70%)`
      }}
      style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden', background: '#000' }}
    >

      {/* Drifting mesh-gradient light field */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <div className="mesh-drift" style={{ position: 'absolute', top: '-15%', left: '-5%', width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle, rgba(10,191,191,0.30) 0%, transparent 60%)', filter: 'blur(40px)' }} />
        <div className="mesh-drift" style={{ position: 'absolute', bottom: '-20%', right: '-8%', width: 640, height: 640, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.16) 0%, transparent 60%)', filter: 'blur(50px)', animationDelay: '-8s' }} />
        <div className="mesh-drift" style={{ position: 'absolute', top: '30%', left: '45%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(6,80,80,0.5) 0%, transparent 65%)', filter: 'blur(45px)', animationDelay: '-15s' }} />
      </div>

      {/* Arabian geometric motif — faint, radially masked */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, backgroundImage: `url("${motif}")`, opacity: 0.06, WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 40%, #000 0%, transparent 75%)', maskImage: 'radial-gradient(ellipse 70% 70% at 50% 40%, #000 0%, transparent 75%)', pointerEvents: 'none' }} />

      {/* Mouse spotlight */}
      <div ref={spotRef} style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }} />

      {/* Content */}
      <div className="hero-grid" style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: 1180, margin: '0 auto', padding: '120px 24px 90px' }}>

        {/* ── Left: copy ── */}
        <div className="hero-left">

          {/* Badge */}
          <motion.div {...fade(0)} style={{ marginBottom: 28 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px', borderRadius: 999, background: 'rgba(10,191,191,0.08)', border: '1px solid rgba(10,191,191,0.2)', color: '#0ABFBF', fontSize: 11, fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase' }}>
              <span className="live-pulse" style={{ width: 6, height: 6, borderRadius: 999, background: '#0ABFBF', display: 'inline-block', boxShadow: '0 0 8px #0ABFBF' }} />
              Abu Dhabi · Pre-Seed 2026
            </span>
          </motion.div>

          {/* Headline — kinetic masked reveal */}
          <h1 style={{ fontSize: 'clamp(46px, 7vw, 88px)', fontWeight: 900, letterSpacing: '-0.045em', lineHeight: 0.98, color: '#fff', marginBottom: 22 }}>
            <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.04em' }}>
              <motion.span {...line(0.15)} style={{ display: 'block' }}>Know before</motion.span>
            </span>
            <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.04em' }}>
              <motion.span {...line(0.28)} style={{ display: 'block' }} className="text-shimmer">it's too late.</motion.span>
            </span>
          </h1>

          {/* Arabic line */}
          <motion.p {...fade(0.5)} dir="rtl" lang="ar" style={{ fontSize: 'clamp(16px,2vw,22px)', fontWeight: 600, color: 'rgba(10,191,191,0.7)', marginBottom: 18 }}>
            اعرف قبل فوات الأوان
          </motion.p>

          {/* Subtitle */}
          <motion.p {...fade(0.58)} className="hero-sub" style={{ fontSize: 'clamp(15px, 1.6vw, 18px)', fontWeight: 300, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, marginBottom: 36 }}>
            The world's first smart health collar for camels. Real-time vitals, GPS, and on-device AI — engineered for the desert, built for the GCC.
          </motion.p>

          {/* Buttons */}
          <motion.div {...fade(0.68)} className="hero-btns" style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 48, flexWrap: 'wrap' }}>
            <Magnetic strength={0.35}>
              <button onClick={onCTA} className="btn-shine"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '15px 32px', borderRadius: 999, background: '#fff', color: '#000', fontSize: 14, fontWeight: 700, border: 'none', cursor: 'pointer', whiteSpace: 'nowrap', boxShadow: '0 8px 30px rgba(255,255,255,0.12)' }}
              >
                Get early access <ArrowRight size={14} />
              </button>
            </Magnetic>
            <Magnetic strength={0.25}>
              <button onClick={onDemo}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 9, padding: '15px 32px', borderRadius: 999, background: 'rgba(10,191,191,0.08)', color: '#0ABFBF', fontSize: 14, fontWeight: 600, border: '1px solid rgba(10,191,191,0.25)', cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s', backdropFilter: 'blur(8px)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(10,191,191,0.16)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(10,191,191,0.08)' }}
              >
                <span className="live-pulse" style={{ width: 6, height: 6, borderRadius: 999, background: '#0ABFBF', boxShadow: '0 0 8px #0ABFBF' }} />
                Try the live demo
              </button>
            </Magnetic>
          </motion.div>

          {/* Stats strip */}
          <motion.div {...fade(0.78)} className="hero-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,auto)', gap: 0, width: 'fit-content' }}>
            {stats.map((s, i) => (
              <div key={i} style={{ padding: '0 22px', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.1)' : 'none' }}>
                <div style={{ fontSize: 'clamp(20px,2.4vw,28px)', fontWeight: 900, letterSpacing: '-0.04em', color: s.accent ? '#0ABFBF' : '#fff', lineHeight: 1, marginBottom: 5 }}>
                  {s.value}
                </div>
                <div style={{ fontSize: 9.5, fontWeight: 600, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.08em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Right: live vitals monitor (tap to open the demo) ── */}
        <div className="hero-visual" style={{ display: 'flex', justifyContent: 'center' }}>
          <HeroVisual onClick={onDemo} />
        </div>

      </div>

      {/* Scroll indicator */}
      <motion.div {...fade(0.9)} style={{ position: 'absolute', bottom: 26, left: '50%', transform: 'translateX(-50%)', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, pointerEvents: 'none' }}>
        <span style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)' }}>Scroll</span>
        <ChevronDown size={16} color="rgba(255,255,255,0.4)" className="float-bob" />
      </motion.div>

      {/* Bottom fade into next section */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 140, background: 'linear-gradient(to top, #000 0%, transparent 100%)', zIndex: 2, pointerEvents: 'none' }} />

      {/* Responsive */}
      <style>{`
        .hero-grid { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 56px; }
        .hero-left { display: flex; flex-direction: column; align-items: center; max-width: 560px; }
        .hero-sub { max-width: 460px; }
        .hero-visual { order: -1; }
        @media (min-width: 960px) {
          .hero-grid { display: grid; grid-template-columns: 1.05fr 0.95fr; align-items: center; text-align: left; gap: 64px; }
          .hero-left { align-items: flex-start; }
          .hero-visual { order: 0; justify-content: flex-end; }
        }
      `}</style>
    </section>
  )
}
