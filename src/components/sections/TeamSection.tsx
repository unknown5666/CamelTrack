'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'

function LinkedinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

interface Member {
  name: string
  role: string
  location: string
  bio: string
  photo: string        // drop a file here (e.g. /team/saad.jpg) and it appears automatically
  initials: string
  chips: string[]
  highlight?: string
  linkedin: string
}

// Add Fahad / Mutayab later by appending objects here — no restructuring needed.
const team: Member[] = [
  {
    name: 'Saad Khan',
    role: 'Founder',
    location: 'Abu Dhabi, UAE',
    bio: '8 years deploying and maintaining large-scale IoT and hardware systems across Abu Dhabi government — 200+ devices, 300+ sites, 12,000+ users. Now applying that same engineering discipline to the GCC\'s most underserved industry.',
    photo: '/team/saad.jpg',
    initials: 'SK',
    chips: ['IoT Hardware', 'Sensor Engineering', 'Field Deployment', 'Government Systems', 'Full-Stack Builder'],
    highlight: 'Still building. Deeply committed to getting it right.',
    linkedin: 'https://linkedin.com/in/saad-khan-95165b6a/',
  },
]

function PhotoCircle({ photo, initials }: { photo: string; initials: string }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div style={{ position: 'relative', width: 120, height: 120, borderRadius: 999, flexShrink: 0, overflow: 'hidden', boxShadow: '0 0 0 2px #0ABFBF, 0 0 18px rgba(10,191,191,0.25)', background: 'linear-gradient(135deg, #0ABFBF 0%, #C9A84C 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <span style={{ fontSize: 40, fontWeight: 900, color: '#000', letterSpacing: '-0.02em' }}>{initials}</span>
      {/* Real photo fades in once it loads; until then the gradient + initials show */}
      <img src={photo} alt="" aria-hidden onLoad={() => setLoaded(true)}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: loaded ? 1 : 0, transition: 'opacity 0.4s' }} />
    </div>
  )
}

function TeamCard({ m }: { m: Member }) {
  return (
    <motion.div
      className="team-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8%' }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -4 }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(10,191,191,0.35)'; e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.5), 0 0 24px rgba(10,191,191,0.12)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.boxShadow = 'none' }}
      style={{ background: '#0F0F10', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 24, padding: 30, maxWidth: 580, margin: '0 auto', display: 'flex', gap: 28, alignItems: 'center', transition: 'border-color 0.25s, box-shadow 0.25s', width: '100%' }}
    >
      <PhotoCircle photo={m.photo} initials={m.initials} />

      <div className="team-content" style={{ flex: 1, minWidth: 0 }}>
        <h3 style={{ fontSize: 24, fontWeight: 900, letterSpacing: '-0.03em', color: '#fff', lineHeight: 1.1 }}>{m.name}</h3>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#0ABFBF', marginTop: 3 }}>{m.role}</div>
        <div className="team-loc" style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 6, color: '#5a5f63' }}>
          <MapPin size={12} />
          <span style={{ fontSize: 12 }}>{m.location}</span>
        </div>

        <p style={{ fontSize: 13.5, color: '#888', lineHeight: 1.7, marginTop: 16 }}>{m.bio}</p>

        {/* Credibility chips */}
        <div className="team-chips" style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginTop: 18 }}>
          {m.chips.map(c => (
            <span key={c} style={{ padding: '5px 12px', borderRadius: 999, fontSize: 11, fontWeight: 600, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', color: '#c4c4c4', whiteSpace: 'nowrap' }}>{c}</span>
          ))}
        </div>

        {m.highlight && (
          <p style={{ fontSize: 12.5, color: '#C9A84C', lineHeight: 1.6, marginTop: 18, fontStyle: 'italic' }}>{m.highlight}</p>
        )}

        <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`}
          style={{ marginTop: 18, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: 48, height: 48, borderRadius: 12, background: 'rgba(10,191,191,0.08)', border: '1px solid rgba(10,191,191,0.2)', color: '#0ABFBF', textDecoration: 'none', transition: 'background 0.2s' }}
          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(10,191,191,0.18)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'rgba(10,191,191,0.08)')}
        >
          <LinkedinIcon size={20} />
        </a>
      </div>
    </motion.div>
  )
}

export default function TeamSection() {
  return (
    <section id="team" className="grain" style={{ background: '#0A0A0A', position: 'relative', overflow: 'hidden', padding: '110px 0' }}>
      {/* subtle mesh accent — keeps it connected to the rest of the dark sections */}
      <div className="mesh-drift" style={{ position: 'absolute', top: '-15%', left: '-8%', width: 520, height: 520, borderRadius: '50%', background: 'radial-gradient(circle, rgba(10,191,191,0.10), transparent 62%)', filter: 'blur(55px)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ maxWidth: 680, margin: '0 auto 48px', textAlign: 'center' }}>
          <span style={{ display: 'block', fontSize: 11, fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: '#0ABFBF', marginBottom: 14 }}>Team</span>
          <h2 style={{ fontSize: 'clamp(32px,5vw,56px)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.04, color: '#fff', marginBottom: 16 }}>
            Built by.
          </h2>
          <p style={{ fontSize: 15, color: '#888', lineHeight: 1.7 }}>
            One engineer. Deep roots in Abu Dhabi. Obsessed with the problem.
          </p>
        </motion.div>

        {/* Card grid — add more members and they flow into a responsive row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16, justifyContent: 'center' }}>
          {team.map(m => <TeamCard key={m.name} m={m} />)}
        </div>
      </div>

      {/* Responsive: stack the card on mobile */}
      <style>{`
        @media (max-width: 560px) {
          .team-card { flex-direction: column !important; text-align: center; gap: 18px !important; padding: 26px 22px !important; }
          .team-loc { justify-content: center; }
          .team-chips { justify-content: center; }
        }
      `}</style>
    </section>
  )
}
