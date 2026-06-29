'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Home, MapPin, Bell, User, ChevronLeft, ChevronRight, Phone, Share2,
  Activity, Thermometer, Footprints, Navigation, Bluetooth, Globe, Stethoscope, Info, X,
} from 'lucide-react'
import { herd, sortedAlerts, STATUS, Camel, Status, Alert, ECG_PATH } from '@/lib/demoData'

type Tab = 'home' | 'map' | 'alerts' | 'profile'

const MOTIF = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72'%3E%3Cg fill='none' stroke='%230ABFBF' stroke-width='1'%3E%3Crect x='19' y='19' width='34' height='34'/%3E%3Crect x='19' y='19' width='34' height='34' transform='rotate(45 36 36)'/%3E%3C/g%3E%3C/svg%3E"

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n))

/* ── small shared bits ───────────────────────────────────── */
function Ecg({ color, h = 54 }: { color: string; h?: number }) {
  return (
    <svg viewBox="0 0 350 60" preserveAspectRatio="none" style={{ width: '100%', height: h, display: 'block' }}>
      <defs>
        <linearGradient id={`g${color.slice(1)}`} x1="0" x2="1">
          <stop offset="0" stopColor={color} stopOpacity="0" />
          <stop offset="0.5" stopColor={color} stopOpacity="1" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1="0" y1="30" x2="350" y2="30" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
      <path className="ecg-path" d={ECG_PATH} fill="none" stroke={`url(#g${color.slice(1)})`} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Pill({ status }: { status: Status }) {
  const s = STATUS[status]
  return <span style={{ fontSize: 9.5, fontWeight: 800, padding: '3px 9px', borderRadius: 999, background: s.color, color: status === 'critical' ? '#fff' : '#000', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{s.label}</span>
}

function Avatar({ c, size = 44 }: { c: Camel; size?: number }) {
  return (
    <div style={{ width: size, height: size, borderRadius: 999, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.42, background: 'radial-gradient(circle at 35% 30%, #1a1c1e, #0b0c0d)', boxShadow: `0 0 0 2px ${STATUS[c.status].color}, 0 0 12px ${STATUS[c.status].color}55` }}>🐪</div>
  )
}

const screenStyle: React.CSSProperties = { position: 'absolute', inset: 0, overflowY: 'auto', padding: '8px 18px 90px', WebkitOverflowScrolling: 'touch' }

/* ── HOME ─────────────────────────────────────────────────── */
function HomeScreen({ live, onOpen }: { live: Record<string, { hr: number; temp: number }>; onOpen: (id: string) => void }) {
  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })
  const crit = herd.filter(c => c.status !== 'healthy').length
  return (
    <div style={screenStyle}>
      <div style={{ paddingTop: 8, marginBottom: 18 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: '#5a5f63', letterSpacing: '0.04em' }}>Al Dhafra · {today}</div>
        <h1 style={{ fontSize: 30, fontWeight: 900, letterSpacing: '-0.04em', color: '#fff', marginTop: 2 }}>Your herd</h1>
        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          <span style={{ fontSize: 11, fontWeight: 700, padding: '6px 12px', borderRadius: 999, background: 'rgba(10,191,191,0.1)', border: '1px solid rgba(10,191,191,0.2)', color: '#0ABFBF' }}>4 active</span>
          <span style={{ fontSize: 11, fontWeight: 700, padding: '6px 12px', borderRadius: 999, background: 'rgba(255,59,48,0.1)', border: '1px solid rgba(255,59,48,0.25)', color: '#FF6B61' }}>{crit} need attention</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {herd.map(c => {
          const col = STATUS[c.status].color
          return (
            <motion.button key={c.id} whileTap={{ scale: 0.975 }} onClick={() => onOpen(c.id)}
              style={{ textAlign: 'left', background: '#101213', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 20, padding: 14, cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Avatar c={c} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 16, fontWeight: 800, color: '#fff' }}>{c.name}</span>
                    <span style={{ fontSize: 12, color: '#5a5f63', fontWeight: 500 }} lang="ar">{c.nameAr}</span>
                  </div>
                  <div style={{ fontSize: 11, color: '#5a5f63' }}>{c.breed} · {c.age}</div>
                </div>
                <Pill status={c.status} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ flex: 1, opacity: 0.9 }}><Ecg color={col} h={32} /></div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
                  <Activity size={12} color={col} />
                  <span style={{ fontSize: 17, fontWeight: 900, color: '#fff', fontVariantNumeric: 'tabular-nums' }}>{live[c.id]?.hr ?? c.hr}</span>
                  <span style={{ fontSize: 10, color: '#5a5f63' }}>bpm</span>
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

/* ── DETAIL ───────────────────────────────────────────────── */
function DetailScreen({ c, live, onBack, onAction }: { c: Camel; live: Record<string, { hr: number; temp: number }>; onBack: () => void; onAction: (m: string) => void }) {
  const col = STATUS[c.status].color
  const d = live[c.id] ?? { hr: c.hr, temp: c.temp }
  const tile = (Icon: typeof Activity, label: string, value: string, unit: string) => (
    <div style={{ background: '#101213', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: '13px 14px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 7 }}><Icon size={12} color="#5a5f63" /><span style={{ fontSize: 9, fontWeight: 700, color: '#5a5f63', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{label}</span></div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}><span style={{ fontSize: 21, fontWeight: 900, color: '#fff', letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums' }}>{value}</span><span style={{ fontSize: 10, color: '#5a5f63', fontWeight: 600 }}>{unit}</span></div>
    </div>
  )
  return (
    <div style={screenStyle}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingTop: 6, marginBottom: 16 }}>
        <motion.button whileTap={{ scale: 0.9 }} onClick={onBack} style={{ width: 34, height: 34, borderRadius: 999, background: '#101213', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><ChevronLeft size={18} color="#fff" /></motion.button>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ fontSize: 20, fontWeight: 900, color: '#fff', letterSpacing: '-0.03em' }}>{c.name}</span><span style={{ fontSize: 13, color: '#5a5f63' }} lang="ar">{c.nameAr}</span></div>
          <div style={{ fontSize: 11, color: '#5a5f63' }}>{c.breed} · {c.age}</div>
        </div>
        <Pill status={c.status} />
      </div>

      {/* ECG hero */}
      <div style={{ position: 'relative', background: `linear-gradient(180deg, ${col}14, transparent)`, border: `1px solid ${col}33`, borderRadius: 20, padding: '16px 16px 8px', marginBottom: 10, overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span style={{ fontSize: 40, fontWeight: 900, color: '#fff', letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums' }}>{d.hr}</span>
          <span style={{ fontSize: 13, color: col, fontWeight: 700 }}>bpm</span>
          <span style={{ marginLeft: 'auto', fontSize: 10, fontWeight: 700, color: col, textTransform: 'uppercase', letterSpacing: '0.08em' }}>● Live</span>
        </div>
        <Ecg color={col} h={64} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 10 }}>
        {tile(Thermometer, 'Temp', `${d.temp}`, '°C')}
        {tile(Footprints, 'Steps', c.steps.toLocaleString(), '')}
        {tile(Navigation, 'Range', `${c.dist}`, 'km')}
      </div>

      {/* GPS */}
      <div style={{ position: 'relative', height: 110, borderRadius: 18, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.06)', marginBottom: 10, background: 'linear-gradient(135deg, #0a1413, #0a0a0a)' }}>
        <div className="mesh-drift" style={{ position: 'absolute', top: '-30%', left: '20%', width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(10,191,191,0.2), transparent 65%)', filter: 'blur(20px)' }} />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url("${MOTIF}")`, opacity: 0.05 }} />
        <div style={{ position: 'absolute', top: '52%', left: '46%' }}>
          <span className="live-pulse" style={{ position: 'absolute', width: 30, height: 30, borderRadius: 999, background: `${col}33`, left: -11, top: -11 }} />
          <span style={{ display: 'block', width: 9, height: 9, borderRadius: 999, background: col, boxShadow: `0 0 10px ${col}` }} />
        </div>
        <div style={{ position: 'absolute', bottom: 10, left: 12, display: 'flex', alignItems: 'center', gap: 5 }}><MapPin size={11} color="#0ABFBF" /><span style={{ fontSize: 10, color: '#fff', fontWeight: 600 }}>Al Dhafra reserve · live</span></div>
      </div>

      {/* AI insight */}
      <div style={{ background: 'rgba(10,191,191,0.06)', border: '1px solid rgba(10,191,191,0.18)', borderRadius: 18, padding: 16, marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}><span className="live-pulse" style={{ width: 6, height: 6, borderRadius: 999, background: '#0ABFBF' }} /><span style={{ fontSize: 9.5, fontWeight: 800, color: '#0ABFBF', letterSpacing: '0.1em', textTransform: 'uppercase' }}>AI Insight</span></div>
        <p style={{ fontSize: 13, color: '#d4d4d4', lineHeight: 1.55, marginBottom: 6 }}>{c.insight}</p>
        <p style={{ fontSize: 11, color: '#5a5f63', direction: 'rtl', textAlign: 'right' }} lang="ar">{c.insightAr}</p>
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <motion.button whileTap={{ scale: 0.97 }} onClick={() => onAction(`Calling vet for ${c.name}…`)} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, padding: '13px 0', borderRadius: 14, background: col, color: c.status === 'critical' ? '#fff' : '#000', fontSize: 13, fontWeight: 800, border: 'none', cursor: 'pointer' }}><Phone size={14} /> Call vet</motion.button>
        <motion.button whileTap={{ scale: 0.97 }} onClick={() => onAction('Shared via WhatsApp ✓')} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, padding: '13px 0', borderRadius: 14, background: '#101213', color: '#fff', fontSize: 13, fontWeight: 800, border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer' }}><Share2 size={14} /> Share</motion.button>
      </div>
    </div>
  )
}

/* ── ALERTS ───────────────────────────────────────────────── */
function AlertsScreen({ onOpen }: { onOpen: (a: Alert) => void }) {
  return (
    <div style={screenStyle}>
      <div style={{ paddingTop: 8, marginBottom: 16 }}>
        <h1 style={{ fontSize: 30, fontWeight: 900, letterSpacing: '-0.04em', color: '#fff' }}>Alerts</h1>
        <div style={{ fontSize: 12, color: '#5a5f63', marginTop: 2 }}>Sorted by urgency</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {sortedAlerts.map(a => {
          const col = STATUS[a.status].color
          return (
            <motion.button key={a.id} whileTap={{ scale: 0.98 }} onClick={() => onOpen(a)}
              style={{ textAlign: 'left', display: 'flex', alignItems: 'center', gap: 12, background: '#101213', border: `1px solid ${col}22`, borderRadius: 16, padding: '14px 14px', cursor: 'pointer' }}>
              <span style={{ width: 9, height: 9, borderRadius: 999, background: col, flexShrink: 0, boxShadow: `0 0 8px ${col}` }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>{a.camel}</span><span style={{ fontSize: 9, fontWeight: 800, color: col, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{STATUS[a.status].label}</span></div>
                <div style={{ fontSize: 12, color: '#8a8f93', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.msg}</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 2 }}><span style={{ fontSize: 10, color: '#5a5f63' }}>{a.time}</span><ChevronRight size={15} color="#3a3f43" /></div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

/* ── MAP ──────────────────────────────────────────────────── */
function MapScreen({ onOpen }: { onOpen: (id: string) => void }) {
  const [sel, setSel] = useState<Camel | null>(null)
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'linear-gradient(160deg, #08100f 0%, #060708 60%)' }}>
      {/* generative desert */}
      <div className="mesh-drift" style={{ position: 'absolute', top: '-10%', left: '-10%', width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(10,191,191,0.18), transparent 62%)', filter: 'blur(40px)' }} />
      <div className="mesh-drift" style={{ position: 'absolute', bottom: '-15%', right: '-10%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.14), transparent 62%)', filter: 'blur(40px)', animationDelay: '-9s' }} />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: `url("${MOTIF}")`, opacity: 0.05 }} />
      <svg viewBox="0 0 366 738" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        {[0.35, 0.52, 0.68, 0.84].map((y, i) => (
          <path key={i} d={`M-20 ${738 * y} C 90 ${738 * (y - 0.06)}, 240 ${738 * (y + 0.06)}, 386 ${738 * (y - 0.03)}`} fill="none" stroke="rgba(201,168,76,0.10)" strokeWidth="1.5" />
        ))}
      </svg>

      {/* header */}
      <div style={{ position: 'absolute', top: 14, left: 18, right: 18, zIndex: 5 }}>
        <h1 style={{ fontSize: 26, fontWeight: 900, letterSpacing: '-0.04em', color: '#fff' }}>Herd map</h1>
        <div style={{ fontSize: 12, color: '#8a8f93' }}>Al Dhafra reserve · 4 tracked</div>
      </div>

      {/* dots */}
      {herd.map(c => {
        const col = STATUS[c.status].color
        return (
          <button key={c.id} onClick={() => setSel(c)} style={{ position: 'absolute', left: `${c.coords.x}%`, top: `${c.coords.y}%`, transform: 'translate(-50%,-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
            <span className="live-pulse" style={{ position: 'absolute', width: 34, height: 34, borderRadius: 999, background: `${col}30`, left: -17, top: -17 }} />
            <span style={{ display: 'block', width: 14, height: 14, borderRadius: 999, background: col, boxShadow: `0 0 12px ${col}`, border: '2px solid rgba(0,0,0,0.4)' }} />
          </button>
        )
      })}

      {/* selected mini-card */}
      {sel && (
        <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          style={{ position: 'absolute', bottom: 86, left: 16, right: 16, zIndex: 6, display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(16,18,19,0.92)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 18, padding: 12 }}>
          <Avatar c={sel} size={40} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 800, color: '#fff' }}>{sel.name}</div>
            <div style={{ fontSize: 11, color: '#8a8f93' }}>{STATUS[sel.status].label} · {sel.hr} bpm</div>
          </div>
          <motion.button whileTap={{ scale: 0.95 }} onClick={() => onOpen(sel.id)} style={{ padding: '9px 16px', borderRadius: 12, background: '#0ABFBF', color: '#000', fontSize: 12, fontWeight: 800, border: 'none', cursor: 'pointer' }}>View</motion.button>
        </motion.div>
      )}
    </div>
  )
}

/* ── PROFILE ──────────────────────────────────────────────── */
function ProfileScreen() {
  const rows = [
    { Icon: Bell, label: 'Notifications', val: 'WhatsApp · On' },
    { Icon: Globe, label: 'Language', val: 'العربية · EN' },
    { Icon: Stethoscope, label: 'Vet contacts', val: '2 saved' },
    { Icon: Bluetooth, label: 'Devices', val: '4 collars online' },
    { Icon: Info, label: 'About CamelTrack', val: 'v1.0' },
  ]
  return (
    <div style={screenStyle}>
      <div style={{ paddingTop: 8, marginBottom: 16 }}><h1 style={{ fontSize: 30, fontWeight: 900, letterSpacing: '-0.04em', color: '#fff' }}>Profile</h1></div>

      <div style={{ background: 'linear-gradient(135deg, rgba(10,191,191,0.12), rgba(201,168,76,0.06))', border: '1px solid rgba(10,191,191,0.2)', borderRadius: 20, padding: 18, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ width: 50, height: 50, borderRadius: 999, background: 'radial-gradient(circle at 35% 30%, #1a1c1e, #0b0c0d)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, boxShadow: '0 0 0 2px #0ABFBF' }}>🏜️</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 17, fontWeight: 800, color: '#fff' }}>Al Dhafra Farm</div>
          <div style={{ fontSize: 12, color: '#8a8f93' }}>Ahmed Al Mansoori · Abu Dhabi</div>
        </div>
        <span style={{ fontSize: 10, fontWeight: 800, padding: '5px 10px', borderRadius: 999, background: '#0ABFBF', color: '#000', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Pilot</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 16 }}>
        {[['24', 'Camels'], ['4', 'Tracked'], ['100%', 'Uptime']].map(([v, l]) => (
          <div key={l} style={{ background: '#101213', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, padding: '14px 10px', textAlign: 'center' }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: '#0ABFBF', letterSpacing: '-0.03em' }}>{v}</div>
            <div style={{ fontSize: 10, color: '#5a5f63', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={{ background: '#101213', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 18, overflow: 'hidden' }}>
        {rows.map((r, i) => (
          <motion.button key={r.label} whileTap={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
            style={{ width: '100%', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', background: 'none', border: 'none', borderTop: i ? '1px solid rgba(255,255,255,0.05)' : 'none', cursor: 'pointer' }}>
            <r.Icon size={16} color="#0ABFBF" />
            <span style={{ flex: 1, fontSize: 14, fontWeight: 600, color: '#fff' }}>{r.label}</span>
            <span style={{ fontSize: 12, color: '#5a5f63' }}>{r.val}</span>
            <ChevronRight size={15} color="#3a3f43" />
          </motion.button>
        ))}
      </div>
      <p style={{ textAlign: 'center', fontSize: 10, color: '#3a3f43', marginTop: 18 }}>CamelTrack · sample data</p>
    </div>
  )
}

/* ── Tab bar ──────────────────────────────────────────────── */
const TABS: { id: Tab; Icon: typeof Home; label: string }[] = [
  { id: 'home', Icon: Home, label: 'Herd' },
  { id: 'map', Icon: MapPin, label: 'Map' },
  { id: 'alerts', Icon: Bell, label: 'Alerts' },
  { id: 'profile', Icon: User, label: 'Profile' },
]
function TabBar({ tab, onTab, alertCount }: { tab: Tab; onTab: (t: Tab) => void; alertCount: number }) {
  return (
    <div style={{ height: 72, flexShrink: 0, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-around', paddingTop: 10, background: 'rgba(8,9,10,0.86)', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      {TABS.map(t => {
        const active = tab === t.id
        return (
          <motion.button key={t.id} whileTap={{ scale: 0.88 }} onClick={() => onTab(t.id)}
            style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, width: 64, paddingTop: 4 }}>
            {active && <motion.span layoutId="tabdot" style={{ position: 'absolute', top: -10, width: 22, height: 3, borderRadius: 2, background: '#0ABFBF' }} />}
            <div style={{ position: 'relative' }}>
              <t.Icon size={22} color={active ? '#0ABFBF' : '#52575b'} strokeWidth={active ? 2.4 : 2} />
              {t.id === 'alerts' && alertCount > 0 && (
                <span style={{ position: 'absolute', top: -3, right: -5, minWidth: 14, height: 14, borderRadius: 999, background: '#FF3B30', color: '#fff', fontSize: 9, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 3px' }}>{alertCount}</span>
              )}
            </div>
            <span style={{ fontSize: 10, fontWeight: 600, color: active ? '#0ABFBF' : '#52575b' }}>{t.label}</span>
          </motion.button>
        )
      })}
    </div>
  )
}

/* ── Orchestrator ─────────────────────────────────────────── */
export default function DemoApp() {
  const [tab, setTab] = useState<Tab>('home')
  const [openId, setOpenId] = useState<string | null>(null)
  const [sheet, setSheet] = useState<Alert | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [live, setLive] = useState<Record<string, { hr: number; temp: number }>>(
    () => Object.fromEntries(herd.map(c => [c.id, { hr: c.hr, temp: c.temp }]))
  )

  useEffect(() => {
    const id = setInterval(() => {
      setLive(prev => {
        const next = { ...prev }
        herd.forEach(c => {
          const b = prev[c.id]
          next[c.id] = {
            hr: clamp(Math.round(b.hr + (Math.random() - 0.5) * 4), c.hr - 5, c.hr + 5),
            temp: Math.round(clamp(b.temp + (Math.random() - 0.5) * 0.2, c.temp - 0.3, c.temp + 0.3) * 10) / 10,
          }
        })
        return next
      })
    }, 2000)
    return () => clearInterval(id)
  }, [])

  const fireToast = (m: string) => { setToast(m); setTimeout(() => setToast(null), 1800) }
  const openCamel = (id: string) => { setOpenId(id); setSheet(null) }
  const camel = herd.find(c => c.id === openId) || null

  // view key drives the keyed remount transition (reliable — no AnimatePresence)
  const view = openId ? `detail:${openId}` : tab

  return (
    <div style={{ position: 'absolute', inset: 0, background: '#060708', fontFamily: 'Inter, sans-serif' }}>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' }}>
        <div style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
          <motion.div key={view} initial={{ opacity: 0, x: openId ? 26 : 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.33, ease: [0.22, 1, 0.36, 1] }} style={{ position: 'absolute', inset: 0 }}>
            {camel ? <DetailScreen c={camel} live={live} onBack={() => setOpenId(null)} onAction={fireToast} />
              : tab === 'home' ? <HomeScreen live={live} onOpen={openCamel} />
              : tab === 'map' ? <MapScreen onOpen={openCamel} />
              : tab === 'alerts' ? <AlertsScreen onOpen={setSheet} />
              : <ProfileScreen />}
          </motion.div>
        </div>
        <TabBar tab={tab} alertCount={2} onTab={t => { setOpenId(null); setTab(t) }} />
      </div>

      {/* Action sheet */}
      {sheet && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 50 }}>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => setSheet(null)} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.55)' }} />
          <motion.div initial={{ y: 320 }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 34 }}
            style={{ position: 'absolute', left: 0, right: 0, bottom: 0, background: '#141618', borderRadius: '24px 24px 0 0', padding: '12px 16px 28px', borderTop: `2px solid ${STATUS[sheet.status].color}` }}>
            <div style={{ width: 40, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.15)', margin: '0 auto 16px' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16, padding: '0 4px' }}>
              <span style={{ width: 10, height: 10, borderRadius: 999, background: STATUS[sheet.status].color }} />
              <div style={{ flex: 1 }}><div style={{ fontSize: 16, fontWeight: 800, color: '#fff' }}>{sheet.camel}</div><div style={{ fontSize: 12, color: '#8a8f93' }}>{sheet.msg}</div></div>
            </div>
            {[
              { label: 'Call vet now', Icon: Phone, action: () => fireToast(`Calling vet for ${sheet.camel}…`), primary: true },
              { label: 'Share location', Icon: Share2, action: () => fireToast('Shared via WhatsApp ✓') },
              { label: 'Dismiss alert', Icon: X, action: () => {} },
            ].map(b => (
              <motion.button key={b.label} whileTap={{ scale: 0.98 }} onClick={() => { b.action(); setSheet(null) }}
                style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '15px 16px', marginBottom: 8, borderRadius: 14, background: b.primary ? STATUS[sheet.status].color : '#1d2022', color: b.primary ? (sheet.status === 'critical' ? '#fff' : '#000') : '#fff', fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer' }}>
                <b.Icon size={17} /> {b.label}
              </motion.button>
            ))}
          </motion.div>
        </div>
      )}

      {/* In-app toast */}
      {toast && (
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          style={{ position: 'absolute', bottom: 88, left: 24, right: 24, zIndex: 60, background: 'rgba(20,22,24,0.96)', backdropFilter: 'blur(12px)', border: '1px solid rgba(10,191,191,0.3)', borderRadius: 14, padding: '13px 16px', textAlign: 'center', fontSize: 13, fontWeight: 600, color: '#fff' }}>
          {toast}
        </motion.div>
      )}
    </div>
  )
}
