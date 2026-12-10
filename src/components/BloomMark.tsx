type Props = { size?: number; className?: string }

const PETAL_ANGLES = [0, 72, 144, 216, 288]

/** Shoppeeyy "Bloom" mark: five soft gradient petals around a light centre. */
export function BloomMark({ size = 26, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="shoppeey-bloom" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F08A62" />
          <stop offset="0.5" stopColor="#F6B48F" />
          <stop offset="1" stopColor="#EC8AA6" />
        </linearGradient>
      </defs>
      {PETAL_ANGLES.map((a) => (
        <ellipse
          key={a}
          cx="32"
          cy="18"
          rx="8"
          ry="14"
          fill="url(#shoppeey-bloom)"
          fillOpacity="0.8"
          transform={`rotate(${a} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="5" className="fill-canvas" />
    </svg>
  )
}
