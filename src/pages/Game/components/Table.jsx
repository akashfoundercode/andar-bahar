// Game table: uniformly scaled center stage with dealer, oval table, betting pads, cards, and chip selector styled with Tailwind CSS.
import { useRef, useMemo } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Card from '../../../components/Card'
import Chip from '../../Game/components/Chip'
import useScale from '../../../hooks/useScale'
import { CHIPS, ZONE, TABLE_W, TABLE_H } from '../../../constants/gameConstants'
import { stackOf } from '../../../utils/gameHelpers'
import { fmt } from '../../../utils/currencyFormatter'
import tableImage from '../../../assets/images/table.png'
import dealerGif from '../../../assets/gif/Animated Casino Dealer Card Deal Fames (0.5x).gif'
import dealerStill from '../../../assets/images/dealer-poster.png'
import andarImg from '../../../assets/images/andar.png'
import baharImg from '../../../assets/images/bahar.png'
import JokerCard3D from '../../Game/components/JokerCard3D'
import { DEFAULT_LAYOUT } from './TableAdjuster'

const isAndroid = /Android/i.test(navigator.userAgent)

function Pad({ side, g, adj }) {
  const z = ZONE[side]
  const isA = side === 'andar'
  const win = g.winner === side
  const stack = stackOf(g.displayBets[side])

  return (
    <motion.div
      onClick={() => g.place(side)}
      whileTap={{ scale: adj.scale * 0.98 }}
      animate={
        win
          ? { filter: ['drop-shadow(0 0 10px #ffd34d)', 'drop-shadow(0 0 45px #fff3a0)', 'drop-shadow(0 0 10px #ffd34d)'] }
          : { filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.35))' }
      }
      transition={{ duration: 1, repeat: win ? Infinity : 0 }}
      className="absolute cursor-pointer"
      style={{
        left: z.x + adj.dx,
        top: z.y + adj.dy,
        width: z.w,
        height: z.h,
        transformPerspective: 800,
        rotate: adj.rotate,
        rotateX: adj.rotateX,
        rotateY: adj.rotateY,
        scale: adj.scale,
      }}
    >
      <img
        src={isA ? andarImg : baharImg}
        alt={isA ? 'Andar' : 'Bahar'}
        className="w-full h-full object-contain pointer-events-none block"
      />
      {/* Coins / Bet Chips placed cleanly in the lower spot, separate from dealt cards */}
      <div className="absolute" style={{ left: z.cx - z.x - 25, top: z.h - 76 }}>
        {stack.map((c, i) => (
          <Chip key={i} chip={c} size={48} style={{ position: 'absolute', top: -i * 6, left: 0 }} />
        ))}
        {g.bets[side] > 0 && (
          <div className="absolute top-[50px] -left-[20px] w-[90px] text-center bg-black/80 border border-[#ffd34d]/50 rounded-[10px] font-bold text-[15px] text-[#ffd34d]">
            {g.bets[side].toLocaleString('en-IN')}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default function Table({ g }) {
  const wrapRef = useRef(null)
  const scale = useScale(wrapRef, TABLE_W, TABLE_H) * (isAndroid ? 1.2 : 0.88)
  const layout = DEFAULT_LAYOUT
  const cw = 62

  const mAdj = layout.machine

  const dealt = side => {
    const n = g.cards[side].length
    const z = ZONE[side]
    const adj = layout[side]
    const offsets = [0, 16, 36, 76]
    const rotations = [-9, -4, 5, 11]
    const lastIndex = Math.max(0, n - 1)
    const spread = Math.floor(lastIndex / offsets.length) * 25 + offsets[lastIndex % offsets.length]
    const x0 = z.cx + adj.dx - (spread + cw) / 2
    return g.cards[side].map((c, i) => {
      const group = Math.floor(i / offsets.length)
      const slot = i % offsets.length
      const x = x0 + group * 25 + offsets[slot]
      const y = z.y - 26 + adj.dy + Math.min(group * 4, 24) + [0, -7, 5, -3][slot]
      const rotation = rotations[slot] + (group % 2 ? -2 : 2)

      return (
        <motion.div
          key={side + i}
          initial={{
            x: side === 'andar' ? 535 : 725,
            y: 165,
            scale: 0.5,
            opacity: 0,
            rotateZ: side === 'andar' ? -22 : 22,
          }}
          animate={{ x, y, scale: 1, opacity: 1, rotateZ: rotation }}
          transition={{ duration: 0.72, ease: [0.18, 0.72, 0.22, 1] }}
          className="absolute left-0 top-0"
          style={{ zIndex: 10 + i }}
        >
          <Card card={c} w={cw} revealDelay={0.58} />
        </motion.div>
      )
    })
  }

  return (
    <div ref={wrapRef} className="relative flex-1 h-full min-w-0 min-h-0 flex items-center justify-center">
      <div className="relative shrink-0" style={{ width: TABLE_W * scale, height: TABLE_H * scale }}>
        <div
          className="relative origin-top-left"
          style={{ width: TABLE_W, height: TABLE_H, transform: `scale(${scale})` }}
        >
          {/* Dealer Chair + Animated Dealer GIF (placed behind the table so lower body is hidden by the table) */}
          <div className="pointer-events-none absolute left-1/2 top-[-14px] z-0 flex -translate-x-1/2 flex-col items-center">
            {/* Velvet & Gold Casino Chair Backrest behind Dealer */}
            <div
              aria-hidden="true"
              className="absolute top-[42px] h-[155px] w-[158px] rounded-t-[78px] border-[3px] border-[#ffd34d]/70 bg-[radial-gradient(circle_at_50%_25%,#6b21a8_0%,#2e0b4e_65%,#140424_100%)] shadow-[0_0_24px_rgba(168,85,247,0.45),inset_0_4px_12px_rgba(255,215,100,0.2)]"
            />
            <img
              key={`${g.phase}-${g.roundId}`}
              src={g.phase === 'dealing' ? dealerGif : dealerStill}
              alt="Dealer"
              className="relative z-[1] h-[290px] w-[310px] object-contain [filter:drop-shadow(0_0_16px_rgba(190,100,255,0.55))]"
            />
          </div>

          {/* Oval table (z-[2] covers the lower part of the dealer so she sits naturally behind the table) */}
          <img
            src={tableImage}
            alt=""
            className="absolute left-0 top-[125px] w-[1320px] h-[520px] object-fill pointer-events-none z-[2]"
          />

          <div className="absolute inset-0 z-[3]">
            <Pad side="andar" g={g} adj={layout.andar} />
            <Pad side="bahar" g={g} adj={layout.bahar} />

            {/* 3D Card Dispenser Machine + Ejecting Joker Card */}
            <div
              className="absolute z-[6]"
              style={{
                left: 660 + mAdj.dx,
                top: 228 + mAdj.dy,
                transform: `translateX(-50%) perspective(900px) rotate(${mAdj.rotate}deg) rotateX(${mAdj.rotateX}deg) rotateY(${mAdj.rotateY}deg) scale(${mAdj.scale})`,
              }}
            >
              <JokerCard3D
                card={g.phase !== 'betting' ? g.joker : null}
                faceUp={g.phase !== 'betting'}
                matched={g.phase === 'result' && Boolean(g.winner)}
                w={104}
              />
            </div>

            {dealt('andar')}
            {dealt('bahar')}

            {/* Chip selector arrows */}
            {[[179, ChevronLeft, -1], [1067, ChevronRight, 1]].map(([x, I, d]) => (
              <button
                key={d}
                aria-label={d < 0 ? 'Previous chip' : 'Next chip'}
                onClick={() => {
                  const i = CHIPS.findIndex(c => c.v === g.chip)
                  g.setChip(CHIPS[Math.min(5, Math.max(0, i + d))].v)
                }}
                className="absolute top-[648px] w-[68px] h-[68px] rounded-full bg-[radial-gradient(#4b1a9a,#1a0640)] border-4 border-[#e6b94a] grid place-items-center"
                style={{ left: x }}
              >
                <I size={40} color="#ffd34d" strokeWidth={4} />
              </button>
            ))}

            {/* Chips */}
            {CHIPS.map((c, i) => (
              <div key={c.v} className="absolute top-[638px]" style={{ left: 294 + i * 129 }}>
                <Chip chip={c} size={84} selected={g.chip === c.v} onClick={() => g.setChip(c.v)} />
              </div>
            ))}

            {/* Bot chips */}
            {g.flying.map(f => (
              <motion.div
                key={f.id}
                initial={{ x: f.from.x, y: f.from.y, opacity: 1, scale: 0.8 }}
                animate={{ x: ZONE[f.side].cx - 20 + (f.id * 40 - 20), y: ZONE[f.side].cy + (f.id * 30 - 15), scale: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="absolute left-0 top-0 z-20"
              >
                <Chip chip={f.chip} size={44} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function WinEffects({ g }) {
  const fired = useRef(false)

  useMemo(() => {
    if (g.phase !== 'result' || !g.winner) { fired.current = false; return }
    if (fired.current) return
    fired.current = true

    import('canvas-confetti').then(({ default: confetti }) => {
      const colors = g.winAmount > 0
        ? ['#ffd34d', '#ffe27a', '#fff1a8', '#4ade80', '#ffffff']
        : ['#ff5a5a', '#ff8585', '#ffb3b3', '#aaaaaa', '#ffffff']

      const burst = (origin) => confetti({
        particleCount: 120,
        spread: 80,
        startVelocity: 55,
        origin,
        colors,
        shapes: ['circle', 'square'],
        scalar: 1.1,
        ticks: 220,
        gravity: 1.1,
        drift: 0,
        zIndex: 35,
      })

      // Left cannon
      burst({ x: 0.1, y: 0.6 })
      // Right cannon
      burst({ x: 0.9, y: 0.6 })
      // Center top burst after short delay
      setTimeout(() => burst({ x: 0.5, y: 0.3 }), 250)
    })
  }, [g.phase, g.winner])

  if (g.phase !== 'result' || !g.winner) return null
  const lossAmount = g.bets[g.winner === 'andar' ? 'bahar' : 'andar']

  return (
    <div className="fixed inset-0 z-30 pointer-events-none overflow-hidden grid place-items-center">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
        className="relative z-10 max-w-[86vw] rounded-[22px] border-2 border-[#ffd34d] bg-[radial-gradient(ellipse_at_top,#371653_0%,#180a2b_58%,#090311_100%)] px-6 py-4 text-center shadow-[0_0_32px_rgba(255,211,77,0.55),inset_0_2px_12px_rgba(255,255,255,0.12)] backdrop-blur-md"
      >
        <div
          className="gold-text font-['Cinzel',serif] font-black tracking-[0.08em] text-[clamp(30px,4.8vw,56px)] [filter:drop-shadow(0_3px_8px_rgba(0,0,0,0.95))]"
          style={{
            WebkitTextStroke: '1px #8b5a13',
            textShadow: '0 1px 0 #fff1a8, 0 2px 0 #d6a333, 0 3px 0 #9c6415, 0 5px 0 #59350b, 0 8px 12px rgba(0,0,0,0.9)',
          }}
        >
          {g.winner === 'andar' ? 'ANDAR' : 'BAHAR'} WINS!
        </div>
        {g.winAmount > 0 && (
          <div className="text-[clamp(18px,2.7vw,32px)] font-bold text-[#8dffad] [text-shadow:0_2px_8px_rgba(0,0,0,0.95)]">
            You won {fmt(g.winAmount)}
          </div>
        )}
        {lossAmount > 0 && (
          <div className="text-[clamp(18px,2.7vw,32px)] font-bold text-[#ff8585] [text-shadow:0_2px_8px_rgba(0,0,0,0.95)]">
            You lose {fmt(lossAmount)}
          </div>
        )}
      </motion.div>
    </div>
  )
}
