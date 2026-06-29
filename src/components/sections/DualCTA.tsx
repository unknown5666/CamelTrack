'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { ToastMessage } from '@/components/ui/Toast'
import LeadModal from '@/components/ui/LeadModal'
import { LeadType } from '@/lib/leads'

export default function DualCTA({ addToast }: { addToast: (t: Omit<ToastMessage, 'id'>) => void }) {
  const [modal, setModal] = useState<LeadType | null>(null)
  return (
    <section style={{ background: '#000', padding: '120px 0', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(10,191,191,0.07) 0%, transparent 65%)' }} />
      <div className="grid-bg" style={{ position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>

        {/* Headline */}
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 56 }}>
          <span style={{ display: 'block', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#0ABFBF', marginBottom: 14 }}>
            Get Involved
          </span>
          <h2 style={{ fontSize: 'clamp(32px, 6vw, 68px)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.02, color: '#fff', marginBottom: 12 }}>
            The herd is waiting.
          </h2>
          <p style={{ fontSize: 15, color: '#444' }}>Whether you run a farm or a fund — get in first.</p>
        </motion.div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 12, maxWidth: 800, margin: '0 auto' }}>

          {/* Farmers */}
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            style={{ background: '#0A0A0A', border: '1px solid #1A1A1A', borderRadius: 24, padding: '32px 28px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#0ABFBF', marginBottom: 20 }}>For Farmers</div>
            <div style={{ fontSize: 30, fontWeight: 900, letterSpacing: '-0.04em', color: '#fff', marginBottom: 6, lineHeight: 1.1 }}>Free 3-month<br />trial</div>
            <div style={{ fontSize: 13, color: '#444', marginBottom: 4 }}>First 50 farms · no credit card</div>
            <div style={{ fontSize: 12, color: '#2A2A2A', marginBottom: 20, direction: 'rtl' }} lang="ar">أول 50 مزرعة تحصل مجاناً</div>
            <p style={{ fontSize: 13, color: '#555', lineHeight: 1.65, marginBottom: 28 }}>
              Full monitoring, bilingual WhatsApp alerts, and dedicated support — at zero cost for 90 days.
            </p>
            <button onClick={() => setModal('trial')}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                padding: '14px 24px', borderRadius: 14, background: '#fff', color: '#000',
                fontSize: 13, fontWeight: 800, border: 'none', cursor: 'pointer', transition: 'opacity 0.2s', marginTop: 'auto' }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.88')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              Apply for free trial <ArrowRight size={14} />
            </button>
          </motion.div>

          {/* Investors */}
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.18 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            style={{ background: '#0ABFBF', borderRadius: 24, padding: '32px 28px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(0,0,0,0.45)', marginBottom: 20 }}>For Investors</div>
            <div style={{ fontSize: 30, fontWeight: 900, letterSpacing: '-0.04em', color: '#000', marginBottom: 16, lineHeight: 1.1 }}>Pre-seed<br />round</div>
            <p style={{ fontSize: 13, color: 'rgba(0,0,0,0.55)', lineHeight: 1.65, marginBottom: 28 }}>
              Abu Dhabi-based. First mover in a $534M market with zero direct competition. Raising pre-seed now. Seed round to follow after pilot validation.
            </p>
            <div style={{ marginTop: 'auto' }}>
              <button onClick={() => setModal('investor')}
                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  padding: '14px 24px', borderRadius: 14, background: '#000', color: '#fff',
                  fontSize: 13, fontWeight: 800, border: 'none', cursor: 'pointer', transition: 'opacity 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
              >
                Request investor deck <ArrowRight size={14} />
              </button>
            </div>
          </motion.div>

        </div>

        {/* Trust line */}
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 }}
          style={{ textAlign: 'center', marginTop: 48, fontSize: 12, color: '#2A2A2A', letterSpacing: '0.04em' }}>
          Founded in Abu Dhabi · Building for the GCC · Pre-seed 2026 ·{' '}
          <span style={{ color: '#0ABFBF' }} lang="ar">مؤسسة في أبوظبي</span>
        </motion.p>

      </div>

      <LeadModal type={modal ?? 'trial'} open={modal !== null} onClose={() => setModal(null)} />
    </section>
  )
}
