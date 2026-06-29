'use client'

import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import LiveDashboard from '@/components/ui/LiveDashboard'
import { ToastMessage } from '@/components/ui/Toast'
import { Sun, Radio, Satellite, ShieldCheck, Thermometer, Heart, Activity } from 'lucide-react'

// Arabian 8-point star motif (shared with hero)
const FEAT_MOTIF = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='84' height='84'%3E%3Cg fill='none' stroke='%230ABFBF' stroke-width='1'%3E%3Crect x='22' y='22' width='40' height='40'/%3E%3Crect x='22' y='22' width='40' height='40' transform='rotate(45 42 42)'/%3E%3C/g%3E%3C/svg%3E"

/* ── Alert stack ─────────────────────────────────────────────────────────── */
const alerts = [
  { camel: 'Rania', status: 'Critical', color: '#FF3B30', msg: 'No movement 5h · Temp 40.1°C',       ar: 'لا حركة 5 ساعات',     time: '2 min ago' },
  { camel: 'Layla', status: 'Warning',  color: '#C9A84C', msg: 'Elevated temperature 39.8°C, 3+ h',  ar: 'ارتفاع درجة الحرارة', time: '14 min ago' },
  { camel: 'Noor',  status: 'Healthy',  color: '#0ABFBF', msg: 'All vitals normal · Active grazing',  ar: 'جميع المؤشرات طبيعية', time: '1h ago' },
]

function AlertStack({ addToast }: { addToast: (t: Omit<ToastMessage, 'id'>) => void }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  return (
    <div ref={ref} style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%', maxWidth: 360 }}>
      {alerts.map((a, i) => (
        <motion.div key={a.camel}
          initial={{ opacity: 0, x: 28 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: i * 0.1, type: 'spring', stiffness: 320, damping: 28 }}
          style={{ background: '#080808', border: `1px solid ${a.color}22`, borderRadius: 18, padding: '16px 18px' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 7, height: 7, borderRadius: 999, background: a.color, display: 'block', flexShrink: 0 }} />
              <span style={{ fontWeight: 800, fontSize: 13, color: '#fff' }}>{a.camel}</span>
              <span style={{ fontSize: 9, fontWeight: 800, padding: '3px 8px', borderRadius: 999, background: `${a.color}18`, color: a.color, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{a.status}</span>
            </div>
            <span style={{ fontSize: 10, color: '#333' }}>{a.time}</span>
          </div>
          <p style={{ fontSize: 12, color: '#666', marginBottom: 4, lineHeight: 1.45 }}>{a.msg}</p>
          <p style={{ fontSize: 11, color: '#2A2A2A', marginBottom: 12, direction: 'rtl', textAlign: 'right' }} lang="ar">{a.ar}</p>
          <div style={{ display: 'flex', gap: 8 }}>
            {[
              { label: 'Call vet', bg: a.color, fg: a.status === 'Critical' ? '#fff' : '#000', action: () => addToast({ message: `Calling vet for ${a.camel} 📞`, type: 'success' }) },
              { label: 'Share',    bg: '#111',  fg: '#666',                                    action: () => addToast({ message: 'Alert shared via WhatsApp ✓', type: 'info' }) },
            ].map(btn => (
              <button key={btn.label} onClick={btn.action}
                style={{ flex: 1, padding: '9px 0', borderRadius: 10, fontSize: 12, fontWeight: 700, background: btn.bg, color: btn.fg, border: btn.bg === '#111' ? '1px solid #1A1A1A' : 'none', cursor: 'pointer', transition: 'opacity 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.8')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  )
}

/* ── Hardware photo card ─────────────────────────────────────────────────── */
const hw = [
  { Icon: Sun,         label: 'Solar Charged',  sub: '5W panel · infinite operation',      color: '#C9A84C' },
  { Icon: Radio,       label: 'LoRa SX1262',    sub: 'Up to 10km range · no SIM card',      color: '#0ABFBF' },
  { Icon: Satellite,   label: 'GPS NEO-6M',     sub: '10m accuracy · fast satellite acquisition', color: '#C9A84C' },
  { Icon: ShieldCheck, label: 'IP67 Rated',     sub: 'Dust & waterproof',                   color: '#888'    },
  { Icon: Thermometer, label: 'DS18B20',        sub: '±0.5°C body temperature',             color: '#0ABFBF' },
  { Icon: Heart,       label: 'MAX30102',       sub: 'Optical BPM + irregular patterns',    color: '#FF3B30' },
]

function HardwareVisual() {
  return (
    <div style={{ width: '100%', maxWidth: 480, position: 'relative' }}>
      {/* PCB hero image */}
      <div style={{ borderRadius: 24, overflow: 'hidden', position: 'relative', aspectRatio: '4/3' }}>
        <img
          src="/hardware.png"
          alt="CamelTrack collar hardware internals — ESP32-S3 board with sensors"
          loading="lazy"
          decoding="async"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 30%, rgba(0,0,0,0.85) 100%)' }} />
        {/* Floating spec tags */}
        <div style={{ position: 'absolute', bottom: 20, left: 20, right: 20, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {['ESP32-S3', 'MAX30102', 'DS18B20', 'SX1262', 'NEO-6M', 'MPU6050'].map(chip => (
            <span key={chip} style={{ padding: '4px 10px', borderRadius: 999, fontSize: 10, fontWeight: 700, background: 'rgba(10,191,191,0.15)', border: '1px solid rgba(10,191,191,0.3)', color: '#0ABFBF', backdropFilter: 'blur(8px)' }}>
              {chip}
            </span>
          ))}
        </div>
      </div>

      {/* Spec grid below image */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 6, marginTop: 6 }}>
        {hw.map(({ Icon, label, sub, color }) => (
          <div key={label} style={{ background: '#0A0A0A', border: '1px solid #111', borderRadius: 14, padding: '14px 12px' }}>
            <Icon size={14} color={color} style={{ marginBottom: 8 }} />
            <div style={{ fontWeight: 700, fontSize: 11, color: '#fff', marginBottom: 2 }}>{label}</div>
            <div style={{ fontSize: 10, color: '#444', lineHeight: 1.4 }}>{sub}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Feature sections ────────────────────────────────────────────────────── */
const features = [
  {
    id: 'health', darkBg: true,
    bgImg: null,
    eyebrow: 'Health Monitoring',
    headline: 'Illness detected before you can see it.',
    body: 'Continuous vitals monitoring with on-device AI that learns each camel\'s unique baseline. Designed to minimise false alarms through individual baseline learning.',
    details: [
      { Icon: Thermometer, label: 'Body temperature', body: 'DS18B20 reads ±0.5°C. Deviation from personal baseline triggers instant alert.' },
      { Icon: Heart,       label: 'Heart rate',       body: 'MAX30102 optical sensor. Continuous BPM monitoring and irregular pattern detection.' },
      { Icon: Activity,    label: 'AI baseline',      body: 'On-device AI designed to adapt to each individual camel. Fewer false alarms, faster diagnosis.' },
    ],
    visual: 'dashboard',
  },
  {
    id: 'alerts', darkBg: false,
    bgImg: null,
    eyebrow: 'Smart Alerts',
    headline: 'Know the moment something\'s wrong.',
    body: 'Alerts reach you within seconds via WhatsApp in Arabic and English. One tap to call the vet or share with farm management.',
    details: [
      { Icon: Activity, label: 'WhatsApp alerts',  body: 'Bilingual alerts sent instantly. No app required — just your existing WhatsApp.' },
      { Icon: Activity, label: 'Geofencing',        body: 'Define safe zones per herd. Instant alert when any animal strays beyond boundaries.' },
      { Icon: Activity, label: 'Full health report', body: 'Every alert includes a shareable report with the camel\'s recent vitals, location, and AI assessment — ready to send to your vet.' },
    ],
    visual: 'alerts',
  },
  {
    id: 'hardware', darkBg: true,
    bgImg: null,
    eyebrow: 'Rugged Hardware',
    headline: 'Built for 50°C and zero signal.',
    body: 'Every component chosen for the harsh realities of desert operation — extreme heat, dust, sand, no connectivity, no charging infrastructure.',
    details: [
      { Icon: Sun,         label: 'Solar powered', body: 'Solar-assisted charging with LiPo backup — designed for extended field operation without manual charging.' },
      { Icon: Radio,       label: 'LoRa 10km',     body: 'No SIM. No data plan. Up to 10km range. Works deep in the desert.' },
      { Icon: ShieldCheck, label: 'IP67 sealed',   body: 'Fully sealed against dust and water. Survives sandstorms and river crossings.' },
    ],
    visual: 'hardware',
  },
]

/* ── Tilt wrapper ────────────────────────────────────────────────────────── */
function TiltWrap({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div ref={ref}
      onMouseMove={e => {
        if (!ref.current || window.innerWidth < 768) return
        const r = ref.current.getBoundingClientRect()
        const rx = ((e.clientY - r.top  - r.height / 2) / r.height) *  6
        const ry = ((e.clientX - r.left - r.width  / 2) / r.width)  * -6
        ref.current.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`
      }}
      onMouseLeave={() => { if (ref.current) ref.current.style.transform = 'perspective(900px) rotateX(0) rotateY(0)' }}
      style={{ transition: 'transform 0.15s ease-out', display: 'inline-block' }}
    >
      {children}
    </div>
  )
}

/* ── GSAP scroll pin ─────────────────────────────────────────────────────── */
export default function Features({ addToast }: { addToast: (t: Omit<ToastMessage, 'id'>) => void }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth < 768) return
    let ctx: any
    ;(async () => {
      const { gsap }          = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)
      ctx = gsap.context(() => {
        const panels = document.querySelectorAll('.feat-panel')
        panels.forEach((panel, i) => {
          if (i < panels.length - 1) {
            ScrollTrigger.create({
              trigger: panel, start: 'top top', pin: true, pinSpacing: false,
              end: () => `+=${(panels[i + 1] as HTMLElement).offsetTop - (panel as HTMLElement).offsetTop}`,
            })
          }
        })
      }, containerRef)
    })()
    return () => ctx?.revert()
  }, [])

  return (
    <div id="features" ref={containerRef}>
      {features.map((feat, fi) => {
        const bg    = feat.darkBg ? '#000'    : '#F5F5F7'
        const fg    = feat.darkBg ? '#fff'    : '#000'
        const muted = feat.darkBg ? '#555'    : '#888'
        const card  = feat.darkBg ? '#0A0A0A' : '#fff'
        const bdr   = feat.darkBg ? '#141414' : '#E5E5E5'

        return (
          <section key={feat.id} className={feat.darkBg ? 'feat-panel grain' : 'feat-panel'} style={{ background: bg, minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative' }}>

            {/* Living mesh + geometric motif (dark panels only) */}
            {feat.darkBg && (
              <div aria-hidden style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0, pointerEvents: 'none' }}>
                <div className="mesh-drift" style={{ position: 'absolute', top: fi % 2 ? '10%' : '-20%', left: fi % 2 ? '-15%' : '60%', width: 560, height: 560, borderRadius: '50%', background: `radial-gradient(circle, ${fi % 2 ? 'rgba(201,168,76,0.12)' : 'rgba(10,191,191,0.16)'} 0%, transparent 62%)`, filter: 'blur(50px)' }} />
                <div style={{ position: 'absolute', inset: 0, backgroundImage: `url("${FEAT_MOTIF}")`, opacity: 0.05, WebkitMaskImage: 'radial-gradient(ellipse 60% 60% at 50% 50%, #000 0%, transparent 78%)', maskImage: 'radial-gradient(ellipse 60% 60% at 50% 50%, #000 0%, transparent 78%)' }} />
              </div>
            )}

            <div style={{ position: 'relative', zIndex: 1, maxWidth: 1120, margin: '0 auto', padding: '100px 24px', width: '100%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 72, alignItems: 'center' }}>

              {/* Text */}
              <motion.div
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8%' }} transition={{ duration: 0.65 }}
                style={{ order: fi === 1 ? 2 : 0 }}
              >
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: '#0ABFBF', display: 'block', marginBottom: 18 }}>{feat.eyebrow}</span>
                <h2 style={{ fontSize: 'clamp(26px,3.2vw,44px)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.08, color: fg, marginBottom: 16 }}>{feat.headline}</h2>
                <p style={{ fontSize: 15, color: muted, lineHeight: 1.7, marginBottom: 40 }}>{feat.body}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                  {feat.details.map(({ Icon, label, body }, di) => (
                    <motion.div key={label}
                      initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: di * 0.07 + 0.2 }}
                      style={{ display: 'flex', gap: 14 }}
                    >
                      <div style={{ width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, background: card, border: `1px solid ${bdr}` }}>
                        <Icon size={14} color="#0ABFBF" />
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 13, color: fg, marginBottom: 3 }}>{label}</div>
                        <div style={{ fontSize: 13, color: muted, lineHeight: 1.6 }}>{body}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Visual */}
              <motion.div
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8%' }} transition={{ duration: 0.65, delay: 0.1 }}
                style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', order: fi === 1 ? 1 : 0 }}
              >
                {feat.visual === 'dashboard' && <TiltWrap><LiveDashboard /></TiltWrap>}
                {feat.visual === 'alerts'    && <AlertStack addToast={addToast} />}
                {feat.visual === 'hardware'  && <HardwareVisual />}
              </motion.div>

            </div>
          </section>
        )
      })}
    </div>
  )
}
