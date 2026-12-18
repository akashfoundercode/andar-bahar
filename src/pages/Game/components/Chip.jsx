import { useState } from 'react'

// Har chip value ke liye realistic casino color theme (light, main, dark, edge)
const CHIP_THEMES = {
  10:   { light: '#4ade80', main: '#16a34a', dark: '#14532d', rim: '#0b3b1e', accent: '#ffffff' }, // Green
  50:   { light: '#60a5fa', main: '#2563eb', dark: '#1e3a8a', rim: '#112257', accent: '#ffffff' }, // Blue
  100:  { light: '#a78bfa', main: '#7c3aed', dark: '#4c1d95', rim: '#2e1065', accent: '#ffd34d' }, // Purple
  500:  { light: '#f87171', main: '#dc2626', dark: '#7f1d1d', rim: '#450a0a', accent: '#ffd34d' }, // Red
  1000: { light: '#38bdf8', main: '#1d4ed8', dark: '#0f172a', rim: '#070b17', accent: '#ffd34d' }, // Royal Navy (1K)
  5000: { light: '#f472b6', main: '#be185d', dark: '#500724', rim: '#2b0313', accent: '#ffd34d' }, // Magenta (5K)
}

function getLabel(chip) {
  if (chip?.label) return chip.label
  const v = chip?.v ?? 0
  if (v >= 1000) return `${v / 1000}K`
  return String(v)
}

export default function Chip({ chip, size = 72, selected = false, onClick, style = {} }) {
  const [pressed, setPressed] = useState(false)

  const val = chip?.v ?? 10
  const theme = CHIP_THEMES[val] || {
    light: chip?.color || '#fbbf24',
    main: chip?.color || '#d97706',
    dark: '#78350f',
    rim: '#451a03',
    accent: '#ffffff',
  }

  const label = getLabel(chip)
  const depth = Math.max(3, Math.round(size * 0.085)) // Chip ki 3D motai (thickness)
  const isClickable = typeof onClick === 'function'
  const uid = `chip-${val}-${size}`

  return (
    <div
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onClick={onClick}
      onPointerDown={() => isClickable && setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      style={{
        position: style.position || 'relative',
        width: size,
        height: size,
        borderRadius: '50%',
        cursor: isClickable ? 'pointer' : 'default',
        userSelect: 'none',
        flexShrink: 0,
        transform: selected
          ? `translateY(${pressed ? -3 : -10}px) scale(1.08)`
          : pressed
            ? 'translateY(2px) scale(0.96)'
            : 'translateY(0) scale(1)',
        transition: 'transform 0.14s ease, filter 0.18s ease',
        filter: selected
          ? 'drop-shadow(0 0 12px rgba(255, 211, 77, 0.95)) drop-shadow(0 14px 14px rgba(0, 0, 0, 0.7))'
          : 'drop-shadow(0 6px 8px rgba(0, 0, 0, 0.65))',
        ...style,
      }}
    >
      {/* 1. 3D Bottom Thickness / Rim Base */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          transform: `translateY(${depth}px)`,
          background: `repeating-conic-gradient(
            from 0deg,
            ${theme.rim} 0deg 22deg,
            #d4d4d8 22deg 38deg,
            ${theme.rim} 38deg 60deg
          )`,
          boxShadow: `inset 0 -3px 6px rgba(0,0,0,0.85)`,
          border: selected ? '2px solid #ffd34d' : '1px solid rgba(0,0,0,0.6)',
        }}
      />

      {/* 2. Top 3D Chip Surface (SVG for sharp scaling at any size) */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        style={{ position: 'relative', display: 'block', borderRadius: '50%' }}
      >
        <defs>
          {/* Main body gradient */}
          <radialGradient id={`${uid}-body`} cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor={theme.light} />
            <stop offset="55%" stopColor={theme.main} />
            <stop offset="100%" stopColor={theme.dark} />
          </radialGradient>

          {/* Recessed center gradient */}
          <radialGradient id={`${uid}-center`} cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor={theme.dark} stopOpacity="0.95" />
            <stop offset="70%" stopColor={theme.main} stopOpacity="0.95" />
            <stop offset="100%" stopColor={theme.rim} stopOpacity="1" />
          </radialGradient>

          {/* Top glossy shine */}
          <linearGradient id={`${uid}-shine`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
            <stop offset="45%" stopColor="#ffffff" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.28" />
          </linearGradient>
        </defs>

        {/* Outer Chip Disc */}
        <circle cx="50" cy="50" r="48" fill={`url(#${uid}-body)`} stroke={selected ? '#ffe169' : '#111'} strokeWidth={selected ? 3 : 1.5} />

        {/* 6 Molded Casino Edge Stripes (White/Gold Notches) */}
        {[0, 60, 120, 180, 240, 300].map(angle => (
          <g key={angle} transform={`rotate(${angle} 50 50)`}>
            <rect x="44" y="2.5" width="12" height="13" rx="2" fill={theme.accent} opacity="0.95" />
            <rect x="47.5" y="2.5" width="5" height="13" fill={theme.dark} opacity="0.35" />
          </g>
        ))}

        {/* Dashed Decorative Inner Ring */}
        <circle
          cx="50"
          cy="50"
          r="35.5"
          fill="none"
          stroke={theme.accent}
          strokeWidth="2.2"
          strokeDasharray="6 4.5"
          opacity="0.85"
        />

        {/* Recessed Center Inlay */}
        <circle
          cx="50"
          cy="50"
          r="29"
          fill={`url(#${uid}-center)`}
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.5"
        />

        {/* Inner Shadow Ring (gives pressed-in 3D feel) */}
        <circle
          cx="50"
          cy="50"
          r="27.5"
          fill="none"
          stroke="rgba(0,0,0,0.55)"
          strokeWidth="2.5"
        />

        {/* Top Specular Gloss Overlay */}
        <circle cx="50" cy="50" r="47" fill={`url(#${uid}-shine)`} pointerEvents="none" />

        {/* Crisp Embossed Value Text */}
        <text
          x="50"
          y="52"
          textAnchor="middle"
          dominantBaseline="central"
          fill="#000000"
          opacity="0.55"
          fontSize={label.length >= 3 ? '21' : '25'}
          fontWeight="900"
          fontFamily="Poppins, system-ui, sans-serif"
          dy="1.5"
        >
          {label}
        </text>
        <text
          x="50"
          y="52"
          textAnchor="middle"
          dominantBaseline="central"
          fill="#ffffff"
          fontSize={label.length >= 3 ? '21' : '25'}
          fontWeight="900"
          fontFamily="Poppins, system-ui, sans-serif"
        >
          {label}
        </text>
      </svg>
    </div>
  )
}