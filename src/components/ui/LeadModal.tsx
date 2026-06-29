'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { X, Check } from 'lucide-react'
import { saveLead, LeadType } from '@/lib/leads'

type Field = {
  name: string
  label: string
  type: 'text' | 'tel' | 'email' | 'number' | 'textarea'
  required?: boolean
  placeholder?: string
}

const FORMS: Record<LeadType, { title: string; subtitle: string; cta: string; success: string; fields: Field[] }> = {
  trial: {
    title: 'Apply for the free trial',
    subtitle: 'First 50 farms · free 90-day pilot · no card',
    cta: 'Submit application',
    success: "✓ Thank you — we'll be in touch within 24 hours.",
    fields: [
      { name: 'name',     label: 'Name',             type: 'text',   required: true },
      { name: 'phone',    label: 'Phone',            type: 'tel',    required: true, placeholder: '+971 50 123 4567' },
      { name: 'email',    label: 'Email',            type: 'email',  required: true },
      { name: 'location', label: 'Farm location',    type: 'text' },
      { name: 'camels',   label: 'Number of camels', type: 'number' },
    ],
  },
  investor: {
    title: 'Request the investor deck',
    subtitle: 'Pre-seed · Abu Dhabi · first to market',
    cta: 'Request deck',
    success: '✓ Deck sent — check your inbox shortly.',
    fields: [
      { name: 'name',    label: 'Name',               type: 'text',     required: true },
      { name: 'email',   label: 'Email',              type: 'email',    required: true },
      { name: 'firm',    label: 'Firm / Organisation', type: 'text' },
      { name: 'message', label: 'Message',            type: 'textarea' },
    ],
  },
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(fields: Field[], values: Record<string, string>) {
  const errs: Record<string, string> = {}
  for (const f of fields) {
    const v = (values[f.name] || '').trim()
    if (f.required && !v) { errs[f.name] = `${f.label} is required`; continue }
    if (!v) continue
    if (f.type === 'email' && !EMAIL_RE.test(v)) errs[f.name] = 'Enter a valid email address'
    if (f.type === 'tel') {
      const cleaned = v.replace(/[\s()-]/g, '')
      if (!/^(?:\+971|00971|0)?5\d{8}$/.test(cleaned)) errs[f.name] = 'Enter a valid UAE number (+971… or 05…)'
    }
  }
  return errs
}

export default function LeadModal({ type, open, onClose }: { type: LeadType; open: boolean; onClose: () => void }) {
  const cfg = FORMS[type]
  const [values, setValues]   = useState<Record<string, string>>({})
  const [errors, setErrors]   = useState<Record<string, string>>({})
  const [busy, setBusy]       = useState(false)
  const [done, setDone]       = useState(false)

  // latest onClose without re-thrashing effects every render
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  // reset on open / type change
  useEffect(() => {
    if (open) { setValues({}); setErrors({}); setBusy(false); setDone(false) }
  }, [open, type])

  // lock scroll + ESC to close
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onCloseRef.current() }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey) }
  }, [open])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(cfg.fields, values)
    setErrors(errs)
    if (Object.keys(errs).length) return
    setBusy(true)
    await saveLead({ timestamp: new Date().toISOString(), type, ...values })
    setBusy(false)
    setDone(true)
  }

  const inputBase: React.CSSProperties = {
    width: '100%', minHeight: 48, padding: '12px 14px', borderRadius: 12,
    background: '#111', color: '#fff', fontSize: 15, fontFamily: 'inherit',
    outline: 'none', transition: 'border-color 0.2s',
  }

  if (!open) return null

  return (
    <>
        <motion.div
          className="lead-backdrop"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)' }}
        >
          <motion.div
            className="lead-panel"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={e => e.stopPropagation()}
            style={{ position: 'relative', width: '100%', maxWidth: 440, maxHeight: '90vh', overflowY: 'auto', background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20, padding: '32px 28px', boxShadow: '0 40px 120px rgba(0,0,0,0.7)' }}
          >
            {/* Close */}
            <button onClick={onClose} aria-label="Close"
              style={{ position: 'absolute', top: 16, right: 16, width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 999, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#888', cursor: 'pointer' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={e => (e.currentTarget.style.color = '#888')}
            >
              <X size={16} />
            </button>

            {done ? (
              <div style={{ padding: '24px 0', textAlign: 'center' }}>
                <div style={{ width: 56, height: 56, borderRadius: 999, background: 'rgba(10,191,191,0.12)', border: '1px solid rgba(10,191,191,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                  <Check size={26} color="#0ABFBF" />
                </div>
                <p style={{ fontSize: 17, fontWeight: 700, color: '#fff', lineHeight: 1.5, marginBottom: 24 }}>{cfg.success}</p>
                <button onClick={onClose}
                  style={{ minHeight: 48, padding: '0 28px', borderRadius: 12, background: '#0ABFBF', color: '#000', fontSize: 14, fontWeight: 800, border: 'none', cursor: 'pointer' }}>
                  Done
                </button>
              </div>
            ) : (
              <>
                <div style={{ marginBottom: 24, paddingRight: 32 }}>
                  <h3 style={{ fontSize: 22, fontWeight: 900, letterSpacing: '-0.03em', color: '#fff', marginBottom: 6 }}>{cfg.title}</h3>
                  <p style={{ fontSize: 13, color: '#0ABFBF', fontWeight: 600 }}>{cfg.subtitle}</p>
                </div>

                <form onSubmit={submit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {cfg.fields.map(f => {
                    const err = errors[f.name]
                    const common = {
                      value: values[f.name] || '',
                      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                        setValues(v => ({ ...v, [f.name]: e.target.value })),
                      placeholder: f.placeholder,
                      style: { ...inputBase, border: `1px solid ${err ? '#FF3B30' : 'rgba(255,255,255,0.1)'}` },
                    }
                    return (
                      <div key={f.name}>
                        <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#888', marginBottom: 7 }}>
                          {f.label}{f.required && <span style={{ color: '#0ABFBF' }}> *</span>}
                          {!f.required && <span style={{ color: '#444', fontWeight: 400 }}> · optional</span>}
                        </label>
                        {f.type === 'textarea'
                          ? <textarea {...common} rows={3} style={{ ...common.style, minHeight: 88, resize: 'vertical' as const }} />
                          : <input {...common} type={f.type} inputMode={f.type === 'number' ? 'numeric' : undefined} />
                        }
                        {err && <p style={{ fontSize: 12, color: '#FF3B30', marginTop: 6 }}>{err}</p>}
                      </div>
                    )
                  })}

                  <button type="submit" disabled={busy} className="btn-shine"
                    style={{ minHeight: 48, marginTop: 4, borderRadius: 12, background: '#0ABFBF', color: '#000', fontSize: 14, fontWeight: 800, border: 'none', cursor: busy ? 'default' : 'pointer', opacity: busy ? 0.6 : 1 }}>
                    {busy ? 'Sending…' : cfg.cta}
                  </button>
                  <p style={{ fontSize: 11, color: '#333', textAlign: 'center', lineHeight: 1.5 }}>
                    We'll only use your details to contact you about CamelTrack.
                  </p>
                </form>
              </>
            )}
          </motion.div>

        </motion.div>

      {/* Mobile: bottom-sheet, full width */}
      <style>{`
        @media (max-width: 520px) {
          .lead-backdrop { padding: 0 !important; align-items: flex-end !important; }
          .lead-panel { max-width: 100% !important; border-radius: 20px 20px 0 0 !important; max-height: 92vh !important; }
        }
      `}</style>
    </>
  )
}
