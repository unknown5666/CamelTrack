'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from '@/components/ui/Logo'

const links = [
  { label: 'Product',      href: '#features',    id: 'features'    },
  { label: 'How it works', href: '#how-it-works', id: 'how-it-works' },
  { label: 'Market',       href: '#market',       id: 'market'       },
]

export default function Nav({ onCTA, onDemo }: { onCTA: () => void; onDemo: () => void }) {
  const [scrolled, setScrolled]       = useState(false)
  const [open, setOpen]               = useState(false)
  const [isMd, setIsMd]               = useState(false)
  const [activeId, setActiveId]       = useState<string>('')
  const observerRef                   = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    const check = () => setIsMd(window.innerWidth >= 768)
    check()
    window.addEventListener('resize', check)
    const scroll = () => setScrolled(window.scrollY > 32)
    window.addEventListener('scroll', scroll, { passive: true })

    observerRef.current = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    )
    links.forEach(l => {
      const el = document.getElementById(l.id)
      if (el) observerRef.current?.observe(el)
    })

    return () => {
      window.removeEventListener('resize', check)
      window.removeEventListener('scroll', scroll)
      observerRef.current?.disconnect()
    }
  }, [])

  const go = (href: string) => {
    setOpen(false)
    setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }), 60)
  }

  return (
    <>
      <motion.nav
        aria-label="Main navigation"
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
          background: scrolled ? 'rgba(0,0,0,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
          transition: 'background 0.3s',
        }}
      >
        <div style={{ maxWidth: 1120, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <a href="#" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} style={{ textDecoration: 'none', flexShrink: 0 }} aria-label="CamelTrack — back to top">
            <Logo />
          </a>

          {/* Desktop links */}
          {isMd && (
            <div role="list" style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
              {links.map(l => {
                const isActive = activeId === l.id
                return (
                  <button key={l.label} onClick={() => go(l.href)}
                    aria-current={isActive ? 'true' : undefined}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      fontSize: 13, fontWeight: 500, padding: '4px 0',
                      color: isActive ? '#fff' : '#555',
                      transition: 'color 0.2s',
                      borderBottom: isActive ? '1px solid rgba(10,191,191,0.6)' : '1px solid transparent',
                      borderRadius: 0,
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                    onMouseLeave={e => (e.currentTarget.style.color = isActive ? '#fff' : '#555')}
                  >
                    {l.label}
                  </button>
                )
              })}
              <button onClick={onDemo}
                aria-label="Open live demo"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600, color: '#0ABFBF', padding: '4px 0', transition: 'opacity 0.2s', borderRadius: 4 }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.75')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
              >
                <span className="live-pulse" aria-hidden="true" style={{ width: 6, height: 6, borderRadius: 999, background: '#0ABFBF', boxShadow: '0 0 8px #0ABFBF' }} />
                Live demo
              </button>
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {isMd && (
              <button onClick={onCTA}
                aria-label="Get early access to CamelTrack"
                style={{ padding: '8px 20px', borderRadius: 999, background: '#0ABFBF', color: '#000', fontSize: 13, fontWeight: 700, border: 'none', cursor: 'pointer', whiteSpace: 'nowrap', transition: 'opacity 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
              >
                Get early access
              </button>
            )}

            {/* Hamburger — mobile only */}
            {!isMd && (
              <button onClick={() => setOpen(v => !v)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8, display: 'flex', flexDirection: 'column', gap: 5, alignItems: 'center', justifyContent: 'center', width: 36, height: 36 }}
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                aria-controls="mobile-nav"
              >
                {[0, 1, 2].map(i => (
                  <motion.span key={i}
                    animate={open
                      ? i === 0 ? { rotate: 45, y: 6.5 }
                      : i === 1 ? { opacity: 0, scaleX: 0 }
                      : { rotate: -45, y: -6.5 }
                      : { rotate: 0, y: 0, opacity: 1, scaleX: 1 }
                    }
                    style={{ display: 'block', width: 18, height: 1.5, background: '#fff', transformOrigin: 'center', flexShrink: 0 }}
                  />
                ))}
              </button>
            )}
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && !isMd && (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-label="Navigation menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            style={{
              position: 'fixed', top: 60, left: 0, right: 0, zIndex: 40,
              background: 'rgba(0,0,0,0.97)', backdropFilter: 'blur(20px)',
              borderBottom: '1px solid #111', padding: '16px 24px 24px',
              display: 'flex', flexDirection: 'column',
            }}
          >
            {links.map((l, i) => (
              <motion.button key={l.label}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => go(l.href)}
                style={{ textAlign: 'left', padding: '15px 0', fontSize: 19, fontWeight: 700, color: '#fff', background: 'none', border: 'none', borderBottom: '1px solid #111', cursor: 'pointer' }}
              >
                {l.label}
              </motion.button>
            ))}
            <button onClick={() => { setOpen(false); onDemo() }}
              style={{ marginTop: 18, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '15px 0', borderRadius: 14, background: 'rgba(10,191,191,0.1)', color: '#0ABFBF', fontSize: 15, fontWeight: 800, border: '1px solid rgba(10,191,191,0.25)', cursor: 'pointer' }}
            >
              <span className="live-pulse" style={{ width: 7, height: 7, borderRadius: 999, background: '#0ABFBF', boxShadow: '0 0 8px #0ABFBF' }} />
              Try the live demo
            </button>
            <button onClick={() => { setOpen(false); onCTA() }}
              style={{ marginTop: 10, padding: '15px 0', borderRadius: 14, background: '#0ABFBF', color: '#000', fontSize: 15, fontWeight: 800, border: 'none', cursor: 'pointer' }}
            >
              Get early access
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
