'use client'

const items = [
  'Real-time health monitoring', 'GPS tracking', 'AI early detection',
  'Solar-charged', 'LoRa up to 10km', 'Arabic + English', 'IP67 desert-proof',
  'WhatsApp alerts', 'ESP32-S3', 'Heart rate + temperature', 'Geofencing',
]

export default function Marquee() {
  const doubled = [...items, ...items]
  return (
    <div
      className="marquee-track grain"
      style={{
        position: 'relative', overflow: 'hidden', background: '#040506',
        borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '16px 0',
        // soft fade at both edges
        WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%)',
        maskImage: 'linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%)',
      }}
    >
      {/* live feed label */}
      <div
        className="marquee-inner"
        style={{ display: 'flex', alignItems: 'center', width: 'max-content', animation: 'marquee 32s linear infinite', gap: 0 }}
      >
        {doubled.map((item, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 16, whiteSpace: 'nowrap' }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.42)', paddingLeft: 28 }}>
              {item}
            </span>
            <span className="live-pulse" style={{ width: 5, height: 5, borderRadius: 999, background: '#0ABFBF', boxShadow: '0 0 8px rgba(10,191,191,0.8)', flexShrink: 0, animationDelay: `${(i % 5) * 0.2}s` }} />
          </span>
        ))}
      </div>
    </div>
  )
}
