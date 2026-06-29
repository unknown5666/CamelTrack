'use client'

import Logo from '@/components/ui/Logo'
import Link from 'next/link'

const navLinks = [
  { label: 'Product',       href: '#features'    },
  { label: 'How it works',  href: '#how-it-works' },
  { label: 'Market',        href: '#market'       },
  { label: 'Investor deck', href: '#dual-cta'     },
]

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms',          href: '#'         },
]

const linkStyle: React.CSSProperties = {
  fontSize: 12,
  color: '#bbb',
  textDecoration: 'none',
  transition: 'color 0.2s',
  borderRadius: 4,
}

export default function Footer() {
  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer style={{ background: '#F5F5F7', borderTop: '1px solid #E5E5E5' }}>
      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '48px 24px 32px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 40 }}>
          <div>
            <Logo />
            <p style={{ marginTop: 12, fontSize: 13, color: '#999', lineHeight: 1.65, maxWidth: 260 }}>
              Smart health monitoring for camels. Built in Abu Dhabi for the GCC.
            </p>
            <p style={{ marginTop: 4, fontSize: 11, color: '#bbb', direction: 'rtl' }} lang="ar">مراقبة صحة الإبل الذكية · أبوظبي</p>
          </div>
          <nav aria-label="Footer navigation" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 32px', alignItems: 'center' }}>
            {navLinks.map(l => (
              <a key={l.label} href={l.href} onClick={go(l.href)}
                style={{ fontSize: 13, fontWeight: 500, color: '#999', textDecoration: 'none', transition: 'color 0.2s', borderRadius: 4 }}
                onMouseEnter={e => (e.currentTarget.style.color = '#000')}
                onMouseLeave={e => (e.currentTarget.style.color = '#999')}
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <div style={{ paddingTop: 24, borderTop: '1px solid #E5E5E5', display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: 12, color: '#bbb' }}>© 2026 CamelTrack. Abu Dhabi, UAE.</p>
          <nav aria-label="Legal links" style={{ display: 'flex', gap: 24 }}>
            {legalLinks.map(({ label, href }) =>
              href === '#' ? (
                <a key={label} href={href}
                  style={linkStyle}
                  onMouseEnter={e => (e.currentTarget.style.color = '#000')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#bbb')}
                >{label}</a>
              ) : (
                <Link key={label} href={href}
                  style={linkStyle}
                  onMouseEnter={e => (e.currentTarget.style.color = '#000')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#bbb')}
                >{label}</Link>
              )
            )}
          </nav>
        </div>
      </div>
    </footer>
  )
}
