'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useInView, animate } from 'framer-motion'

/* ── Scroll progress bar (top of page) ───────────────────── */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  return (
    <motion.div
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: 3, zIndex: 100,
        transformOrigin: 'left', scaleX,
        background: 'linear-gradient(90deg, #0ABFBF 0%, #7FFFFF 50%, #C9A84C 100%)',
        boxShadow: '0 0 12px rgba(10,191,191,0.6)',
      }}
    />
  )
}

/* ── Magnetic wrapper — element gently follows cursor ─────── */
export function Magnetic({ children, strength = 0.4 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div
      ref={ref}
      style={{ display: 'inline-block', transition: 'transform 0.18s cubic-bezier(0.22,1,0.36,1)' }}
      onMouseMove={e => {
        if (!ref.current || window.innerWidth < 768) return
        const r = ref.current.getBoundingClientRect()
        const x = (e.clientX - r.left - r.width / 2) * strength
        const y = (e.clientY - r.top - r.height / 2) * strength
        ref.current.style.transform = `translate(${x}px, ${y}px)`
      }}
      onMouseLeave={() => { if (ref.current) ref.current.style.transform = 'translate(0,0)' }}
    >
      {children}
    </div>
  )
}

/* ── Count-up number — animates when scrolled into view ──── */
export function CountUp({
  to, prefix = '', suffix = '', decimals = 0, duration = 1.4, separator = true,
}: { to: number; prefix?: string; suffix?: string; decimals?: number; duration?: number; separator?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, {
      duration, ease: [0.22, 1, 0.36, 1],
      onUpdate: v => setVal(v),
    })
    return () => controls.stop()
  }, [inView, to, duration])

  const formatted = val.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: separator,
  })

  return <span ref={ref}>{prefix}{formatted}{suffix}</span>
}

/* ── Animated number — smoothly tweens to target on change ─ */
export function AnimatedNumber({ value, prefix = '' }: { value: number; prefix?: string }) {
  const [display, setDisplay] = useState(value)
  const prev = useRef(value)

  useEffect(() => {
    const controls = animate(prev.current, value, {
      duration: 0.5, ease: [0.22, 1, 0.36, 1],
      onUpdate: v => setDisplay(v),
    })
    prev.current = value
    return () => controls.stop()
  }, [value])

  return <>{prefix}{Math.round(display).toLocaleString('en-US')}</>
}
