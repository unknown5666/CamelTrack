import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy — CamelTrack',
  description: 'How CamelTrack collects, uses, and protects your data.',
}

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section style={{ marginBottom: 40 }}>
    <h2 style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 12, letterSpacing: '-0.02em' }}>{title}</h2>
    <div style={{ fontSize: 15, color: 'rgba(255,255,255,0.55)', lineHeight: 1.75 }}>{children}</div>
  </section>
)

export default function PrivacyPage() {
  return (
    <div style={{ background: '#000', minHeight: '100vh', color: '#fff' }}>
      <style>{`
        .privacy-back:hover { color: #fff !important; }
        .privacy-email:hover { opacity: 0.8; }
      `}</style>

      {/* Header bar */}
      <div style={{ borderBottom: '1px solid #141414', padding: '16px 24px' }}>
        <Link href="/" className="privacy-back" style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', textDecoration: 'none', transition: 'color 0.2s', borderRadius: 4 }}>
          ← Back to CamelTrack
        </Link>
      </div>

      <main style={{ maxWidth: 720, margin: '0 auto', padding: '72px 24px 96px' }}>
        {/* Title block */}
        <div style={{ marginBottom: 56 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 14px', borderRadius: 999, background: 'rgba(10,191,191,0.08)', border: '1px solid rgba(10,191,191,0.18)', color: '#0ABFBF', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 24 }}>
            Legal
          </div>
          <h1 style={{ fontSize: 'clamp(32px,5vw,52px)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.05, marginBottom: 16 }}>
            Privacy Policy
          </h1>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.35)' }}>
            Last updated: 26 June 2026
          </p>
        </div>

        {/* Intro */}
        <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.6)', lineHeight: 1.75, marginBottom: 48, borderLeft: '2px solid rgba(10,191,191,0.4)', paddingLeft: 20 }}>
          CamelTrack (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is an early-stage startup based in Abu Dhabi, UAE. This policy explains what information we collect when you visit our website or fill in a contact form, how we use it, and the choices you have. We keep it short because we collect very little.
        </p>

        <Section title="1. Information we collect">
          <p style={{ marginBottom: 12 }}>We collect only what you voluntarily provide:</p>
          <ul style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <li><strong style={{ color: '#fff' }}>Contact form submissions</strong> — name, email address, and any message you send us via our early-access or investor-deck forms.</li>
            <li><strong style={{ color: '#fff' }}>Usage analytics</strong> — anonymous page-view data (pages visited, rough geographic region, browser type) collected via privacy-respecting analytics. No personal identifiers are stored.</li>
          </ul>
          <p style={{ marginTop: 12 }}>We do not use cookies beyond what is strictly necessary to serve the website. We do not collect payment information.</p>
        </Section>

        <Section title="2. How we use your information">
          <ul style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <li>To respond to your enquiry or investor-deck request.</li>
            <li>To send you product updates you opted into (you can unsubscribe at any time).</li>
            <li>To understand which parts of our website are most useful so we can improve them.</li>
          </ul>
          <p style={{ marginTop: 12 }}>We will never sell your data to third parties or use it for unrelated advertising.</p>
        </Section>

        <Section title="3. Legal basis (GDPR / UAE PDPL)">
          <p>We process your data under <strong style={{ color: '#fff' }}>legitimate interest</strong> (responding to enquiries) and, where applicable, <strong style={{ color: '#fff' }}>consent</strong> (marketing updates). If you are an EU resident, you have the right to access, correct, or delete your personal data. Contact us at the address below to exercise these rights.</p>
        </Section>

        <Section title="4. Data sharing">
          <p style={{ marginBottom: 12 }}>We may share data with:</p>
          <ul style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <li><strong style={{ color: '#fff' }}>Hosting &amp; infrastructure providers</strong> (e.g. Vercel) — solely to deliver the website.</li>
            <li><strong style={{ color: '#fff' }}>Email service providers</strong> — to send and receive messages.</li>
          </ul>
          <p style={{ marginTop: 12 }}>All third-party processors are contractually required to protect your data and may not use it for their own purposes.</p>
        </Section>

        <Section title="5. Data retention">
          <p>We retain contact form submissions for up to 24 months, or until you request deletion. Anonymous analytics data is retained for up to 12 months.</p>
        </Section>

        <Section title="6. Security">
          <p>Your data is transmitted over HTTPS and stored with access controls. As an early-stage startup we follow industry-standard security practices and will notify you promptly in the event of a breach affecting your personal data.</p>
        </Section>

        <Section title="7. Children">
          <p>Our website is not directed at children under 16. We do not knowingly collect data from minors.</p>
        </Section>

        <Section title="8. Changes to this policy">
          <p>We may update this policy as our product evolves. Material changes will be noted at the top of this page with a revised date. Continued use of the site after a change constitutes acceptance.</p>
        </Section>

        <Section title="9. Contact us">
          <p>Questions or requests regarding your data:</p>
          <p style={{ marginTop: 12 }}>
            <strong style={{ color: '#fff' }}>CamelTrack</strong><br />
            Abu Dhabi, United Arab Emirates<br />
            <a href="mailto:privacy@cameltrack.io" className="privacy-email" style={{ color: '#0ABFBF', textDecoration: 'none', borderRadius: 4, transition: 'opacity 0.2s' }}>privacy@cameltrack.io</a>
          </p>
        </Section>

        {/* Back link */}
        <div style={{ marginTop: 64, paddingTop: 32, borderTop: '1px solid #141414' }}>
          <Link href="/" className="privacy-back" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.45)', textDecoration: 'none', borderRadius: 4, transition: 'color 0.2s' }}>
            ← Back to CamelTrack
          </Link>
        </div>
      </main>
    </div>
  )
}
