// Compact floating adjuster to manually move, rotate, and resize Andar, Bahar, and Machine/Joker on the table
import { useState } from 'react'
import { SlidersHorizontal, RotateCcw, X } from 'lucide-react'

export const DEFAULT_LAYOUT = {
  andar: { dx: 0, dy: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1 },
  bahar: { dx: 0, dy: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1 },
  machine: { dx: 0, dy: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1 },
}

const STORAGE_KEY = 'ab_table_layout_v1'

export function loadTableLayout() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_LAYOUT
    const parsed = JSON.parse(raw)
    return {
      andar: { ...DEFAULT_LAYOUT.andar, ...parsed.andar },
      bahar: { ...DEFAULT_LAYOUT.bahar, ...parsed.bahar },
      machine: { ...DEFAULT_LAYOUT.machine, ...parsed.machine },
    }
  } catch {
    return DEFAULT_LAYOUT
  }
}

export function saveTableLayout(layout) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(layout))
  } catch {
    // Ignore storage errors in restricted environments
  }
}

const SLIDERS = [
  ['dx', 'Left / Right (X)', -180, 180, 1],
  ['dy', 'Up / Down (Y)', -160, 160, 1],
  ['rotate', 'Rotate (Z)', -45, 45, 1],
  ['rotateX', 'Tilt Up/Down (X)', -45, 45, 1],
  ['rotateY', 'Tilt Left/Right (Y)', -45, 45, 1],
  ['scale', 'Size (Scale)', 0.6, 1.4, 0.02],
]

export default function TableAdjuster({ layout, onChange, onReset }) {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState('andar')
  const cur = layout[tab]

  const update = (key, val) => {
    onChange({
      ...layout,
      [tab]: { ...cur, [key]: Number(val) },
    })
  }

  return (
    <div className="fixed right-2.5 bottom-[clamp(96px,15vh,148px)] z-40 flex flex-col items-end">
      {!open ? (
        <button
          onClick={() => setOpen(true)}
          className="glass flex items-center gap-1.5 px-3 py-1.5 text-[clamp(11px,1vw,14px)] font-bold text-[#ffd34d] shadow-[0_4px_14px_rgba(0,0,0,0.65)] hover:brightness-110"
        >
          <SlidersHorizontal size={15} />
          <span>Adjust</span>
        </button>
      ) : (
        <div className="glass w-[min(270px,calc(100vw-20px))] p-3 text-xs shadow-[0_12px_30px_rgba(0,0,0,0.85)]">
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold text-[#ffd34d] text-sm">Adjust Table</span>
            <div className="flex items-center gap-2">
              <button
                onClick={onReset}
                title="Reset All"
                className="flex items-center gap-1 rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-semibold hover:bg-white/20"
              >
                <RotateCcw size={12} /> Reset
              </button>
              <button onClick={() => setOpen(false)} aria-label="Close adjuster" className="text-[#ffd34d]">
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Target selector tabs */}
          <div className="grid grid-cols-3 gap-1 mb-2.5">
            {[
              ['andar', 'Andar'],
              ['bahar', 'Bahar'],
              ['machine', 'Machine'],
            ].map(([k, label]) => (
              <button
                key={k}
                onClick={() => setTab(k)}
                className={`rounded-lg py-1 font-bold transition-colors ${
                  tab === k
                    ? 'bg-gradient-to-b from-[#ffe27a] to-[#c68a1a] text-[#2a1500]'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Manual position, rotation & scale sliders */}
          <div className="flex flex-col gap-1.5">
            {SLIDERS.map(([key, label, min, max, step]) => (
              <label key={key} className="flex flex-col gap-0.5">
                <div className="flex justify-between text-[11px] text-white/90">
                  <span>{label}</span>
                  <span className="font-bold text-[#ffd34d]">{cur[key]}</span>
                </div>
                <input
                  type="range"
                  min={min}
                  max={max}
                  step={step}
                  value={cur[key]}
                  onChange={e => update(key, e.target.value)}
                  className="w-full accent-[#ffd34d] cursor-pointer h-1.5"
                />
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
