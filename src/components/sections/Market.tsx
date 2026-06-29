'use client'

import { motion } from 'framer-motion'

const cards = [
  { value: '$534M', label: 'Saudi camel economy', sub: 'Racing · dairy · meat sector',      dark: false },
  { value: '30M',   label: 'Camels in the GCC',   sub: 'UAE, KSA, Oman, Qatar, Kuwait',     dark: false },
  { value: '100M+', label: 'Camels worldwide',    sub: 'GCC is just the start',              dark: false },
  { value: '$0',    label: 'Direct competitors',  sub: 'Zard S28L is GPS only — no vitals',  dark: true  },
]

const tags = ['Hardware + SaaS', 'IoT AgriTech', 'GCC-first', 'First to market', 'No direct competitor', 'Pre-seed 2026']

export default function Market() {
  return (
    <section id="market" style={{ background: '#F5F5F7', position: 'relative' }}>

      {/* Photo header band */}
      <div style={{ position: 'relative', height: 320, overflow: 'hidden' }}>
        <img
          src="https://images.unsplash.com/photo-1760681555543-0a3c65fa10eb?w=1600&q=85&auto=format&fit=crop"
          alt="Camel and rider in the Arabian dunes at golden hour"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 45%' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(245,245,247,1) 100%)' }} />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0 24px 40px', maxWidth: 1120, margin: '0 auto' }}
        >
          <span style={{ display: 'block', fontSize: 11, fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: '#0ABFBF', marginBottom: 10 }}>The Opportunity</span>
          <h2 style={{ fontSize: 'clamp(28px,5vw,52px)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.06, color: '#000' }}>
            Half a billion dollars.<br />
            <span className="text-gradient-teal">Zero competition.</span>
          </h2>
        </motion.div>
      </div>

      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '48px 24px 100px' }}>

        {/* Intro text */}
        <p style={{ fontSize: 15, color: '#888', lineHeight: 1.7, maxWidth: 520, marginBottom: 40 }}>
          The GCC camel industry is digitizing rapidly. Nobody is monitoring animal health. We are first to market with the only complete solution.
        </p>

        {/* Stat cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 8, marginBottom: 8 }}>
          {cards.map((c, i) => (
            <motion.div key={c.label}
              initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              style={{ padding: '28px 24px', borderRadius: 20, background: c.dark ? '#000' : '#fff', border: c.dark ? '1px solid rgba(10,191,191,0.18)' : '1px solid #E5E5E5', cursor: 'default' }}
            >
              <div style={{ fontSize: 'clamp(32px,4vw,48px)', fontWeight: 900, letterSpacing: '-0.04em', color: c.dark ? '#0ABFBF' : '#000', marginBottom: 4 }}>{c.value}</div>
              <div style={{ fontWeight: 700, fontSize: 14, color: c.dark ? '#fff' : '#000', marginBottom: 6 }}>{c.label}</div>
              <div style={{ fontSize: 12, color: c.dark ? '#444' : '#999' }}>{c.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Bottom row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 8 }}>
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            style={{ background: '#fff', border: '1px solid #E5E5E5', borderRadius: 20, padding: '28px 24px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#0ABFBF', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 20 }}>Why now</div>
            <h3 style={{ fontSize: 22, fontWeight: 900, letterSpacing: '-0.03em', color: '#000', marginBottom: 14 }}>The window is open</h3>
            <p style={{ fontSize: 14, color: '#888', lineHeight: 1.75 }}>
              The GCC camel industry is digitizing. Government food-security mandates are accelerating AgriTech adoption. We're first to market with the only complete health solution.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.28 }}
            style={{ background: '#fff', border: '1px solid #E5E5E5', borderRadius: 20, padding: '28px 24px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#0ABFBF', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 20 }}>Business Model</div>
            <h3 style={{ fontSize: 22, fontWeight: 900, letterSpacing: '-0.03em', color: '#000', marginBottom: 10 }}>Hardware + SaaS</h3>
            <p style={{ fontSize: 13, color: '#888', lineHeight: 1.7, marginBottom: 24 }}>
              One-time collar sale plus monthly per-device subscription — predictable recurring revenue, the model behind WHOOP and Apple Watch.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 'auto' }}>
              {tags.map(t => (
                <span key={t} style={{ padding: '5px 12px', borderRadius: 999, fontSize: 11, fontWeight: 700, background: '#000', color: '#fff', whiteSpace: 'nowrap' }}>{t}</span>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
