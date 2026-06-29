'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const steps = [
  {
    num: '01',
    en: 'Fit the collar',
    ar: 'تركيب الطوق',
    body: 'Attaches in under 60 seconds. Designed to sit flush and comfortable against the neck — lightweight, unobtrusive.',
    img: '/hiw/step4.png',
    imgAlt: 'Fitting the CamelTrack collar',
    color: '#0ABFBF',
  },
  {
    num: '02',
    en: 'Sensors read vitals',
    ar: 'استشعار المؤشرات',
    body: 'Heart rate, body temperature, GPS coordinates, and movement — tracked continuously, day and night without interruption.',
    img: '/hardware.png',
    imgAlt: 'CamelTrack collar hardware internals',
    color: '#C9A84C',
  },
  {
    num: '03',
    en: 'AI finds the anomaly',
    ar: 'الذكاء الاصطناعي يكتشف',
    body: 'On-device machine learning builds a unique baseline for each camel. Deviations are flagged early — before visible symptoms appear.',
    img: '/hiw/step2.png',
    imgAlt: 'AI anomaly detection visualization',
    color: '#0ABFBF',
  },
  {
    num: '04',
    en: 'You get the alert',
    ar: 'تصلك التنبيهات فوراً',
    body: 'WhatsApp in Arabic + English. One tap to call the vet, share the alert, or view a full health report.',
    img: '/hiw/step1.png',
    imgAlt: 'CamelTrack critical alert on phone',
    color: '#C9A84C',
  },
]

export default function HowItWorks() {
  const [active, setActive] = useState(0)
  const stepRefs = useRef<(HTMLDivElement | null)[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    stepRefs.current.forEach((el, i) => {
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(i) },
        { threshold: 0.55, rootMargin: '-10% 0px -10% 0px' }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [])

  return (
    <section id="how-it-works" ref={sectionRef} className="grain" style={{ background: '#000', position: 'relative' }}>

      {/* Living mesh glow behind header (clipped to top region) */}
      <div aria-hidden style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 560, overflow: 'hidden', zIndex: 0, pointerEvents: 'none' }}>
        <div className="mesh-drift" style={{ position: 'absolute', top: '-30%', left: '8%', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(10,191,191,0.14) 0%, transparent 62%)', filter: 'blur(55px)' }} />
      </div>

      {/* Section header */}
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1120, margin: '0 auto', padding: '100px 24px 60px' }}>
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <span style={{ display: 'block', fontSize: 11, fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: '#0ABFBF', marginBottom: 14 }}>How It Works</span>
          <h2 style={{ fontSize: 'clamp(30px,5vw,56px)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.06, color: '#fff' }}>
            Collar on.{' '}<span style={{ color: '#0ABFBF' }}>You're covered.</span>
          </h2>
        </motion.div>
      </div>

      {/* Scroll story — desktop: sticky image right, steps left */}
      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '0 24px' }}>

        {/* Desktop layout */}
        <div className="story-desktop" style={{ display: 'flex', gap: 64, alignItems: 'flex-start', paddingBottom: 100 }}>

          {/* Left: scrollable steps */}
          <div style={{ flex: '0 0 420px', display: 'flex', flexDirection: 'column', gap: 0 }}>
            {steps.map((step, i) => (
              <div
                key={step.num}
                ref={el => { stepRefs.current[i] = el }}
                style={{ padding: '80px 0', borderBottom: i < steps.length - 1 ? '1px solid #111' : 'none', transition: 'opacity 0.4s' }}
              >
                <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.12em', color: active === i ? step.color : '#333', marginBottom: 16, transition: 'color 0.4s' }}>
                  {step.num}
                </div>
                <h3 style={{ fontSize: 'clamp(22px,2.5vw,32px)', fontWeight: 900, letterSpacing: '-0.03em', color: active === i ? '#fff' : '#333', marginBottom: 8, transition: 'color 0.4s', lineHeight: 1.15 }}>
                  {step.en}
                </h3>
                <p style={{ fontSize: 12, color: active === i ? '#444' : '#222', marginBottom: 14, direction: 'rtl', transition: 'color 0.4s' }} lang="ar">
                  {step.ar}
                </p>
                <p style={{ fontSize: 15, lineHeight: 1.7, color: active === i ? '#777' : '#2A2A2A', maxWidth: 360, transition: 'color 0.4s' }}>
                  {step.body}
                </p>
                {active === i && (
                  <motion.div initial={{ scaleX: 0, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }} transition={{ duration: 0.5 }}
                    style={{ marginTop: 24, height: 2, width: 48, background: step.color, transformOrigin: 'left', borderRadius: 2 }} />
                )}
              </div>
            ))}
          </div>

          {/* Right: sticky image */}
          <div style={{ flex: 1, position: 'sticky', top: '15vh', height: '70vh', borderRadius: 24, overflow: 'hidden', alignSelf: 'flex-start' }}>
            <AnimatePresence mode="wait">
              <motion.div key={active}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ position: 'absolute', inset: 0 }}
              >
                <img
                  src={steps[active].img}
                  alt={steps[active].imgAlt}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)' }} />
                <div style={{ position: 'absolute', bottom: 0, right: 0, width: 64, height: 64, background: '#000' }} />
                {/* Step indicator overlay */}
                <div style={{ position: 'absolute', bottom: 28, left: 28 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', color: steps[active].color, textTransform: 'uppercase' }}>
                    Step {steps[active].num}
                  </span>
                  <div style={{ fontSize: 18, fontWeight: 900, color: '#fff', letterSpacing: '-0.02em', marginTop: 4 }}>
                    {steps[active].en}
                  </div>
                </div>
                {/* Dot progress */}
                <div style={{ position: 'absolute', bottom: 28, right: 28, display: 'flex', gap: 6 }}>
                  {steps.map((_, di) => (
                    <div key={di} style={{ width: di === active ? 20 : 6, height: 6, borderRadius: 3, background: di === active ? steps[active].color : 'rgba(255,255,255,0.2)', transition: 'all 0.3s' }} />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile layout — stacked cards with images */}
        <div className="story-mobile" style={{ display: 'none', flexDirection: 'column', gap: 4, paddingBottom: 80 }}>
          {steps.map((step, i) => (
            <motion.div key={step.num}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              style={{ borderRadius: 20, overflow: 'hidden', position: 'relative', minHeight: 280 }}
            >
              <img src={step.img} alt={step.imgAlt} style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
              <div style={{ position: 'absolute', bottom: 0, right: 0, width: 64, height: 64, background: '#000', zIndex: 2 }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)' }} />
              <div style={{ position: 'relative', padding: '0 20px 24px', marginTop: 'auto', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '100%', paddingTop: 200 }}>
                <div style={{ fontSize: 10, fontWeight: 800, color: step.color, letterSpacing: '0.12em', marginBottom: 6 }}>{step.num}</div>
                <div style={{ fontWeight: 900, fontSize: 20, color: '#fff', letterSpacing: '-0.02em', marginBottom: 4 }}>{step.en}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 8, direction: 'rtl' }} lang="ar">{step.ar}</div>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.55 }}>{step.body}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Metrics bar */}
      <div style={{ borderTop: '1px solid #0F0F0F', background: '#030303' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))' }}>
          {[
            { value: 'Early detection', label: 'Before symptoms show' },
            { value: 'Bilingual',       label: 'Arabic + English' },
            { value: 'Lightweight',     label: 'Collar weight' },
            { value: '90d',             label: 'Free trial' },
          ].map((m, i) => (
            <div key={m.label} style={{ padding: '28px 16px', textAlign: 'center', borderRight: i < 3 ? '1px solid #0F0F0F' : 'none' }}>
              <div style={{ fontSize: 'clamp(17px,2.2vw,24px)', fontWeight: 900, letterSpacing: '-0.03em', color: '#0ABFBF', marginBottom: 4, lineHeight: 1.15 }}>{m.value}</div>
              <div style={{ fontSize: 10, fontWeight: 600, color: '#333', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{m.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Responsive style */}
      <style>{`
        @media (max-width: 768px) {
          .story-desktop { display: none !important; }
          .story-mobile  { display: flex !important; }
        }
      `}</style>
    </section>
  )
}
