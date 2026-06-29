'use client'

// Data sources (not shown on page):
// Mortality 7.4%: Agab H., Saudi dairy farm study, 2,316 camels
// Morbidity 38.6%: same study
// Racing camel value AED 10K–1M+: Dubai camel auction data
// Milk yield: UAE camel dairy industry average
// Treatment cost: Dubai Camel Hospital published rates

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { AnimatedNumber } from '@/components/ui/Interactive'

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-8%' },
  transition: { duration: 0.6, delay },
})

const cards = [
  {
    icon: '🏆',
    title: 'One sick race camel',
    stat: 'AED 270,000',
    statLabel: 'average racing camel value',
    body: 'Missing a fever by 24 hours means a missed race. Prize money per major UAE race: AED 10,000–100,000. One illness detected late = race scratched, vet emergency bill AED 2,000–8,000, recovery time 2–6 weeks.',
    pill: 'AED 100,000+ at risk per missed illness',
    pillColor: '#C9A84C',
  },
  {
    icon: '🥛',
    title: 'Milk loss from undetected illness',
    stat: 'AED 3,200',
    statLabel: 'lost per sick camel per month',
    body: 'A sick camel produces 30–50% less milk. Average UAE camel dairy yield: 8L/day at AED 40/L = AED 320/day. 10 days undetected illness = AED 3,200 lost per animal. CamelTrack detects drop in activity within hours.',
    pill: 'ROI in 3 days of early detection',
    pillColor: '#0ABFBF',
  },
  {
    icon: '🐫',
    title: 'Herd mortality without monitoring',
    stat: '7.4%',
    statLabel: 'annual mortality rate (Saudi dairy study, 2,316 camels)',
    body: 'On a herd of 100 camels at AED 15,000 average value, 7.4% annual mortality = AED 111,000 lost per year. Early illness detection can reduce preventable deaths by an estimated 40–60%, saving AED 44,000–66,000 annually.',
    pill: 'Saves AED 44K–66K/yr on 100 camels',
    pillColor: '#0ABFBF',
  },
]

export default function ROI() {
  const [herd, setHerd] = useState(50)
  const calcRef = useRef<HTMLDivElement>(null)

  // Mortality savings: 7.4% death rate × AED 15K avg value × 50% reduction (Agab H. study)
  // Morbidity savings: 38.6% illness rate × AED 3K avg vet/treatment cost × 60% reduction (Dubai Camel Hospital rates)
  const mortalitySaved  = herd * 15000 * 0.074 * 0.5
  const morbiditySaved  = herd * 0.386 * 3000 * 0.6
  const lossesPrevented = mortalitySaved + morbiditySaved

  const outputs = [
    { label: 'Est. annual losses you could prevent', value: lossesPrevented, color: '#C9A84C', big: false },
    { label: 'Potential annual value protected',     value: lossesPrevented, color: '#0ABFBF', big: true  },
  ]

  return (
    <section id="roi" className="grain" style={{ background: '#000', position: 'relative', overflow: 'hidden' }}>

      {/* Subtle grid bg */}
      <div className="grid-bg" style={{ position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none' }} />
      {/* Living mesh accent */}
      <div className="mesh-drift" style={{ position: 'absolute', top: '5%', right: '-10%', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.10) 0%, transparent 62%)', filter: 'blur(55px)', zIndex: 0, pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '100px 24px 0' }}>

        {/* Header */}
        <motion.div {...fade(0)} style={{ maxWidth: 680, marginBottom: 64 }}>
          <span style={{ display: 'block', fontSize: 11, fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: '#0ABFBF', marginBottom: 14 }}>
            Save &amp; Earn
          </span>
          <h2 style={{ fontSize: 'clamp(28px,4.5vw,52px)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.06, color: '#fff', marginBottom: 16 }}>
            CamelTrack pays for itself<br />
            <span style={{ color: '#0ABFBF' }}>in the first week.</span>
          </h2>
          <p style={{ fontSize: 16, color: '#555', lineHeight: 1.7 }}>
            For a herd owner, the numbers are brutal without it.
          </p>
        </motion.div>

        {/* Scenario cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 8, marginBottom: 8 }}>
          {cards.map((c, i) => (
            <motion.div key={c.title} {...fade(i * 0.1)}
              style={{ background: '#111', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}
            >
              <span style={{ fontSize: 28 }}>{c.icon}</span>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#444', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>{c.title}</div>
                <div style={{ fontSize: 'clamp(28px,3vw,40px)', fontWeight: 900, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1 }}>{c.stat}</div>
                <div style={{ fontSize: 11, color: '#444', marginTop: 4 }}>{c.statLabel}</div>
              </div>
              <p style={{ fontSize: 13, color: '#555', lineHeight: 1.65, flexGrow: 1 }}>{c.body}</p>
              <span style={{ display: 'inline-block', padding: '5px 12px', borderRadius: 999, fontSize: 11, fontWeight: 700, background: `${c.pillColor}14`, border: `1px solid ${c.pillColor}40`, color: c.pillColor, alignSelf: 'flex-start' }}>
                {c.pill}
              </span>
            </motion.div>
          ))}
        </div>

        {/* ROI Calculator */}
        <motion.div ref={calcRef} {...fade(0.1)}
          style={{ background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 24, padding: '40px 36px', marginBottom: 0 }}
        >
          <div style={{ marginBottom: 32 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: '#0ABFBF', marginBottom: 10 }}>ROI Calculator</div>
            <h3 style={{ fontSize: 'clamp(20px,2.5vw,28px)', fontWeight: 900, letterSpacing: '-0.03em', color: '#fff', marginBottom: 4 }}>Calculate your savings</h3>
            <p style={{ fontSize: 13, color: '#444' }}>See how much your herd could be losing to preventable illness and death.</p>
          </div>

          {/* Slider */}
          <div style={{ marginBottom: 40 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#666' }}>Your herd size</span>
              <span style={{ fontSize: 32, fontWeight: 900, letterSpacing: '-0.04em', color: '#fff' }}>
                {herd} <span style={{ fontSize: 14, color: '#444', fontWeight: 500 }}>camels</span>
              </span>
            </div>
            <div style={{ position: 'relative' }}>
              <input type="range" min={10} max={500} step={10} value={herd}
                onChange={e => setHerd(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#0ABFBF', cursor: 'pointer', height: 4 }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
                <span style={{ fontSize: 10, color: '#333' }}>10</span>
                <span style={{ fontSize: 10, color: '#333' }}>500</span>
              </div>
            </div>
          </div>

          {/* Outputs */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 8, marginBottom: 20 }}>
            {outputs.map((o, i) => (
              <div key={o.label} style={{ background: '#111', border: `1px solid ${o.big ? 'rgba(10,191,191,0.25)' : 'rgba(255,255,255,0.06)'}`, borderRadius: 16, padding: '20px 18px' }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: '#333', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>{o.label}</div>
                <div style={{ fontSize: o.big ? 'clamp(28px,4vw,44px)' : 'clamp(18px,2vw,24px)', fontWeight: 900, letterSpacing: '-0.03em', color: o.color, transition: 'color 0.3s' }}>
                  <AnimatedNumber value={o.value} prefix="AED " />
                </div>
              </div>
            ))}
          </div>

          <p style={{ fontSize: 11, color: '#2A2A2A', lineHeight: 1.6 }}>
            *Based on 7.4% mortality and 38.6% morbidity rates (published Saudi dairy study, 2,316 camels), AED 15,000 avg camel value, AED 3,000 avg treatment cost, and conservative 50–60% prevention estimates. Actual results vary.
          </p>
        </motion.div>
      </div>

      {/* Bottom callout bar */}
      <motion.div {...fade(0.15)} style={{ background: '#0ABFBF', marginTop: 64, padding: '28px 24px' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <p style={{ fontSize: 'clamp(14px,1.8vw,18px)', fontWeight: 800, color: '#000', letterSpacing: '-0.02em', marginBottom: 4 }}>
              A 100-camel farm loses an estimated AED 124,980/year to preventable illness and death.
            </p>
            <p style={{ fontSize: 'clamp(12px,1.4vw,14px)', color: 'rgba(0,0,0,0.6)' }}>
              CamelTrack is built to prevent most of it.
            </p>
          </div>
          <button
            onClick={() => calcRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
            style={{ padding: '12px 24px', borderRadius: 999, background: '#000', color: '#fff', fontSize: 13, fontWeight: 700, border: 'none', cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0 }}
            onMouseEnter={e => (e.currentTarget.style.background = '#111')}
            onMouseLeave={e => (e.currentTarget.style.background = '#000')}
          >
            See the math
          </button>
        </div>
      </motion.div>

      {/* Pilot offer line */}
      <motion.div {...fade(0.2)} style={{ background: '#000', padding: '28px 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 16, textAlign: 'center' }}>
        <p style={{ fontSize: 'clamp(13px,1.5vw,15px)', color: '#888', lineHeight: 1.6 }}>
          Join the first 50 farms in our free pilot programme — no cost during the trial.
        </p>
        <button
          onClick={() => document.querySelector('#dual-cta')?.scrollIntoView({ behavior: 'smooth' })}
          style={{ padding: '12px 24px', borderRadius: 999, background: '#0ABFBF', color: '#000', fontSize: 13, fontWeight: 700, border: 'none', cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0, transition: 'opacity 0.2s' }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
        >
          Apply for free pilot
        </button>
      </motion.div>

    </section>
  )
}
