'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Nav from '@/components/sections/Nav'
import Hero from '@/components/sections/Hero'
import Marquee from '@/components/sections/Marquee'
import Features from '@/components/sections/Features'
import ROI from '@/components/sections/ROI'
import BrandDivider from '@/components/sections/BrandDivider'
import HowItWorks from '@/components/sections/HowItWorks'
import Market from '@/components/sections/Market'
import TeamSection from '@/components/sections/TeamSection'
import DualCTA from '@/components/sections/DualCTA'
import Footer from '@/components/sections/Footer'
import Toast, { ToastMessage } from '@/components/ui/Toast'
import { ScrollProgress } from '@/components/ui/Interactive'
import DemoModal from '@/components/demo/DemoModal'

export default function Page() {
  const [toasts, setToasts] = useState<ToastMessage[]>([])
  const [demoOpen, setDemoOpen] = useState(false)
  const lenisRef = useRef<any>(null)

  useEffect(() => {
    const init = async () => {
      const Lenis = (await import('lenis')).default
      const lenis = new Lenis({ lerp: 0.08, smoothWheel: true })
      lenisRef.current = lenis
      const raf = (t: number) => { lenis.raf(t); requestAnimationFrame(raf) }
      requestAnimationFrame(raf)
    }
    init()
    return () => lenisRef.current?.destroy()
  }, [])

  const addToast = useCallback((t: Omit<ToastMessage, 'id'>) => {
    setToasts(prev => [...prev, { ...t, id: Math.random().toString(36).slice(2) }])
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  const handleCTA = () => {
    addToast({ message: "You're on the list! We'll be in touch within 24 hours 🐪", type: 'success' })
  }

  return (
    <main>
      <ScrollProgress />
      <Nav onCTA={handleCTA} onDemo={() => setDemoOpen(true)} />
      <Hero onCTA={handleCTA} onDemo={() => setDemoOpen(true)} />
      <Marquee />
      <Features addToast={addToast} />
      <ROI />

      {/* Generative section break — telemetry language, bilingual quote */}
      <BrandDivider
        quote="Every camel deserves a doctor in its pocket."
        quoteAr="كل إبل تستحق طبيباً في جيبها"
        height={440}
      />

      <HowItWorks />

      {/* Generative section break */}
      <BrandDivider height={300} />

      <Market />
      <TeamSection />
      <div id="dual-cta">
        <DualCTA addToast={addToast} />
      </div>
      <Footer />
      <Toast toasts={toasts} onRemove={removeToast} />
      <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </main>
  )
}
