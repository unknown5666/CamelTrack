'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import PhoneFrame, { SCREEN_H } from './PhoneFrame'
import DemoApp from './DemoApp'

export default function DemoModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  const [scale, setScale] = useState(1)

  // fit the phone to the viewport height
  useEffect(() => {
    if (!open) return
    const fit = () => setScale(Math.min(1, (window.innerHeight - 96) / (SCREEN_H + 24)))
    fit()
    window.addEventListener('resize', fit)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onCloseRef.current() }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = prev; window.removeEventListener('resize', fit); window.removeEventListener('keydown', onKey) }
  }, [open])

  if (!open) return null

  return (
    <motion.div
      className="grain"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', background: 'radial-gradient(ellipse 70% 70% at 50% 40%, #0c1413 0%, #050506 70%)' }}
    >
      {/* ambient mesh */}
      <div className="mesh-drift" style={{ position: 'absolute', top: '-10%', left: '10%', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(10,191,191,0.16), transparent 62%)', filter: 'blur(60px)', pointerEvents: 'none' }} />
      <div className="mesh-drift" style={{ position: 'absolute', bottom: '-15%', right: '8%', width: 520, height: 520, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.12), transparent 62%)', filter: 'blur(60px)', pointerEvents: 'none', animationDelay: '-10s' }} />

      {/* Badge */}
      <div style={{ position: 'absolute', top: 22, left: '50%', transform: 'translateX(-50%)', zIndex: 2, display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 16px', borderRadius: 999, background: 'rgba(10,191,191,0.1)', border: '1px solid rgba(10,191,191,0.25)', backdropFilter: 'blur(8px)' }}>
        <span className="live-pulse" style={{ width: 6, height: 6, borderRadius: 999, background: '#0ABFBF', boxShadow: '0 0 8px #0ABFBF' }} />
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#0ABFBF' }}>Live demo · sample data</span>
      </div>

      {/* Close */}
      <button onClick={onClose} aria-label="Close demo"
        style={{ position: 'absolute', top: 18, right: 18, zIndex: 3, width: 42, height: 42, borderRadius: 999, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: '#aaa', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', backdropFilter: 'blur(8px)' }}
        onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
        onMouseLeave={e => (e.currentTarget.style.color = '#aaa')}
      >
        <X size={20} />
      </button>

      {/* The phone (outer div = fit-scale, inner = entrance animation) */}
      <div style={{ position: 'relative', zIndex: 1, transform: `scale(${scale})`, transformOrigin: 'center center' }}>
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          onClick={e => e.stopPropagation()}
        >
          <PhoneFrame><DemoApp /></PhoneFrame>
        </motion.div>
      </div>
    </motion.div>
  )
}
