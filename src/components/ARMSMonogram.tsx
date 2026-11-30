import { useId } from "react"

type ARMSMonogramProps = {
  className?: string
  compact?: boolean
  title?: string
}

export function ARMSMonogram({
  className = "",
  compact = false,
  title = "ARMS — Amitesh Ram M S monogram",
}: ARMSMonogramProps) {
  const uid = useId()
  const blackHalfClip = `arms-black-half-${uid}`
  const goldHalfClip = `arms-gold-half-${uid}`

  return (
    <svg
      className={className}
      viewBox="0 0 240 240"
      role="img"
      aria-label={title}
    >
      <defs>
        {/* Same triangle as the black diagonal fill below */}
        <clipPath id={blackHalfClip}>
          <path d="M12 12h216L12 228Z" />
        </clipPath>
        {/* The complementary (gold) triangle */}
        <clipPath id={goldHalfClip}>
          <path d="M228 12v216H12Z" />
        </clipPath>
      </defs>
      <rect x="12" y="12" width="216" height="216" fill="#f5c542" />
      <path d="M12 12h216L12 228Z" fill="#151515" />
      <path d="M24 216 216 24" stroke="#a51f2b" strokeWidth="7" />
      <text
        x="120"
        y={compact ? "136" : "128"}
        fill="#f5f0e5"
        fontFamily="'Arial Narrow', Impact, sans-serif"
        fontSize={compact ? "67" : "74"}
        fontWeight="900"
        letterSpacing="-3"
        textAnchor="middle"
      >
        ARMS
      </text>
      {!compact && (
        <>
          {/* Cream copy for the slice over the black half, ink copy for the slice over gold — the subtitle and rule always stay readable regardless of where they cross the split. */}
          <g clipPath={`url(#${blackHalfClip})`}>
            <text
              x="120"
              y="165"
              fill="#f5f0e5"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize="10"
              fontWeight="700"
              letterSpacing="3"
              textAnchor="middle"
            >
              AMITESH RAM M S
            </text>
            <path d="M52 183h136" stroke="#f5f0e5" strokeWidth="3" />
          </g>
          <g clipPath={`url(#${goldHalfClip})`}>
            <text
              x="120"
              y="165"
              fill="#151515"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize="10"
              fontWeight="700"
              letterSpacing="3"
              textAnchor="middle"
            >
              AMITESH RAM M S
            </text>
            <path d="M52 183h136" stroke="#151515" strokeWidth="3" />
          </g>
          <circle cx="120" cy="183" r="7" fill="#a51f2b" />
        </>
      )}
    </svg>
  )
}
