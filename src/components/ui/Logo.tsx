'use client'

export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      {/* Hex mark */}
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon
          points="16,2 28,9 28,23 16,30 4,23 4,9"
          fill="#0A0A0A"
          stroke="#0ABFBF"
          strokeWidth="1.5"
        />
        {/* Minimal camel shape */}
        <ellipse cx="16" cy="18" rx="7" ry="4" fill="white" opacity="0.9" />
        <ellipse cx="18.5" cy="13.5" rx="3.5" ry="3" fill="white" opacity="0.9" />
        <rect x="8.5" y="14" width="2" height="5" rx="1" fill="white" opacity="0.9" />
        <ellipse cx="9" cy="13" rx="2" ry="1.5" fill="white" opacity="0.9" />
        {/* Pulse dot */}
        <circle cx="24" cy="9" r="2" fill="#0ABFBF">
          <animate attributeName="r" values="2;3.5;2" dur="1.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;0.2;1" dur="1.4s" repeatCount="indefinite" />
        </circle>
      </svg>
      <span className="font-black tracking-tight text-white" style={{ fontSize: 17, letterSpacing: '-0.03em' }}>
        Camel<span style={{ color: '#0ABFBF' }}>Track</span>
      </span>
    </div>
  )
}
