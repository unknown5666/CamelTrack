'use client'

import { motion } from 'framer-motion'
import { ECG_PATH } from '@/lib/demoData'

const MOTIF = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='84' height='84'%3E%3Cg fill='none' stroke='%230ABFBF' stroke-width='1'%3E%3Crect x='22' y='22' width='40' height='40'/%3E%3Crect x='22' y='22' width='40' height='40' transform='rotate(45 42 42)'/%3E%3C/g%3E%3C/svg%3E"

/* Generative section break — same telemetry language as the hero/demo.
   No photography: drifting mesh + Arabian geometry + a travelling ECG line. */
export default function BrandDivider({ quote, quoteAr, height = 300 }: { quote?: string; quoteAr?: string; height?: number }) {
  return (
    <div className="grain" style={{ position: 'relative', height, overflow: 'hidden', background: 'radial-gradient(ellipse 80% 90% at 50% 50%, #0a1413 0%, #050506 70%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* mesh */}
      <div className="mesh-drift" style={{ position: 'absolute', top: '-40%', left: '15%', width: 480, height: 480, borderRadius: '50%', background: 'radial-gradient(circle, rgba(10,191,191,0.20), transparent 62%)', filter: 'blur(50px)', pointerEvents: 'none' }} />
      <div className="mesh-drift" style={{ position: 'absolute', bottom: '-40%', right: '12%', width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.13), transparent 62%)', filter: 'blur(55px)', pointerEvents: 'none', animationDelay: '-9s' }} />

      {/* geometry */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: `url("${MOTIF}")`, opacity: 0.05, WebkitMaskImage: 'radial-gradient(ellipse 70% 80% at 50% 50%, #000 0%, transparent 78%)', maskImage: 'radial-gradient(ellipse 70% 80% at 50% 50%, #000 0%, transparent 78%)', pointerEvents: 'none' }} />

      {/* travelling ECG hairline */}
      <svg viewBox="0 0 350 60" preserveAspectRatio="none" style={{ position: 'absolute', left: 0, right: 0, top: '50%', transform: 'translateY(-50%)', width: '100%', height: 80, opacity: quote ? 0.25 : 0.5, pointerEvents: 'none' }}>
        <defs>
          <linearGradient id="divEcg" x1="0" x2="1">
            <stop offset="0" stopColor="#0ABFBF" stopOpacity="0" />
            <stop offset="0.5" stopColor="#0ABFBF" stopOpacity="1" />
            <stop offset="1" stopColor="#0ABFBF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="ecg-path" d={ECG_PATH} fill="none" stroke="url(#divEcg)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      {/* optional quote */}
      {quote && (
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
          style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 24px', maxWidth: 760 }}>
          <p style={{ fontSize: 'clamp(18px,3vw,32px)', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', lineHeight: 1.4, marginBottom: 10 }}>“{quote}”</p>
          {quoteAr && <p style={{ fontSize: 'clamp(13px,1.5vw,18px)', color: 'rgba(10,191,191,0.5)', direction: 'rtl' }} lang="ar">“{quoteAr}”</p>}
        </motion.div>
      )}
    </div>
  )
}
