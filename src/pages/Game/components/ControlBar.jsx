// Bottom game controls: footer artwork frame with 3D button-in-button controls styled with Tailwind CSS
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Wallet, Trophy, Trash2, RefreshCw, Clock, Hash } from 'lucide-react'
import { fmt } from '../../../utils/currencyFormatter'
import footerBackground from '../../../assets/images/bottom chipscreen.png'

const isIPhone = /iPhone|iPod/.test(navigator.userAgent)
const isAndroid = /Android/i.test(navigator.userAgent)

const outerGoldShellCls =
  'p-[3px] rounded-[clamp(12px,1.3vw,18px)] bg-gradient-to-b from-[#241302] to-[#3d2105] border-2 border-[#ffd34d] shadow-[inset_0_3px_5px_rgba(0,0,0,0.85),0_4px_10px_rgba(0,0,0,0.55)] shrink-0'

function StatBox({ I, label, value, large = false, compact = false }) {
  return (
    <div className={`${outerGoldShellCls} flex-auto ${large ? isIPhone ? 'max-w-[280px] min-w-[clamp(190px,21vw,260px)]' : 'max-w-[250px] min-w-[clamp(160px,18vw,230px)]' : compact ? 'max-w-[140px] min-w-[clamp(72px,8vw,130px)]' : isIPhone ? 'max-w-[160px] min-w-[clamp(84px,9vw,140px)]' : 'max-w-[196px] min-w-[clamp(100px,11.5vw,180px)]'}`}>
      <div className={`flex items-center gap-[clamp(5px,0.7vw,10px)] ${large ? isIPhone ? 'py-[clamp(10px,1.2vw,14px)] px-[clamp(14px,1.5vw,22px)] h-[clamp(64px,6.2vw,82px)]' : 'py-[clamp(7px,0.9vw,11px)] px-[clamp(10px,1.2vw,17px)] h-[clamp(52px,5vw,68px)]' : compact ? 'py-[2px] px-[clamp(5px,0.6vw,8px)] h-[clamp(28px,3vw,40px)]' : isIPhone ? 'py-[clamp(8px,0.9vw,12px)] px-[clamp(7px,0.8vw,11px)] h-[clamp(48px,5vw,66px)]' : 'py-[clamp(3px,0.5vw,7px)] px-[clamp(7px,0.9vw,12px)] h-[clamp(34px,3.8vw,52px)]'} rounded-[clamp(9px,1vw,14px)] border-2 border-[#fff6c2] bg-gradient-to-b from-[#fff1a8] via-[#f5c342] via-40% to-[#9e5d06] shadow-[0_3px_0_#663a04,inset_0_2px_3px_rgba(255,255,255,0.65)] text-[#2a1500] [text-shadow:0_1px_0_rgba(255,255,255,0.45)]`}>
        <I
          size={22}
          color="#4a2500"
          className={`shrink-0 ${large ? isIPhone ? 'w-[clamp(26px,2.6vw,34px)] h-[clamp(26px,2.6vw,34px)]' : 'w-[clamp(20px,2.2vw,29px)] h-[clamp(20px,2.2vw,29px)]' : compact ? 'w-[clamp(12px,1.3vw,17px)] h-[clamp(12px,1.3vw,17px)]' : isIPhone ? 'w-[clamp(20px,2vw,26px)] h-[clamp(20px,2vw,26px)]' : 'w-[clamp(15px,1.7vw,23px)] h-[clamp(15px,1.7vw,23px)]'}`}
        />
        <div className="min-w-0">
          <div className={`${large ? isIPhone ? 'text-[clamp(13px,1.3vw,18px)]' : 'text-[clamp(11px,1.1vw,16px)]' : compact ? 'text-[clamp(8px,0.7vw,10px)]' : isIPhone ? 'text-[clamp(12px,1.15vw,16px)]' : 'text-[clamp(9px,0.85vw,13px)]'} font-bold whitespace-nowrap opacity-90`}>{label}</div>
          <div className={`${large ? isIPhone ? 'text-[clamp(18px,1.8vw,26px)]' : 'text-[clamp(15px,1.5vw,22px)]' : compact ? 'text-[clamp(9px,0.85vw,12px)]' : isIPhone ? 'text-[clamp(16px,1.5vw,22px)]' : 'text-[clamp(11px,1.15vw,18px)]'} font-extrabold whitespace-nowrap`}>{value}</div>
        </div>
      </div>
    </div>
  )
}

function ActionBtn({ I, label, onClick, active, disabled }) {
  const [pressed, setPressed] = useState(false)
  const isSunk = pressed && !disabled

  return (
    <div className={outerGoldShellCls}>
      <button
        onClick={onClick}
        disabled={disabled}
        onPointerDown={() => !disabled && setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        className={`relative flex flex-col items-center justify-center gap-[1px] ${isAndroid ? 'h-[clamp(28px,3.2vw,42px)] min-w-[clamp(40px,4vw,60px)] px-[clamp(4px,0.5vw,8px)] text-[clamp(8px,0.72vw,10px)]' : isIPhone ? 'h-[clamp(48px,5.4vw,68px)] min-w-[clamp(68px,7vw,96px)] px-[clamp(9px,1.1vw,15px)] text-[clamp(12px,1.05vw,16px)]' : 'h-[clamp(34px,3.8vw,52px)] min-w-[clamp(48px,5.2vw,82px)] px-[clamp(6px,0.8vw,12px)] text-[clamp(9px,0.82vw,12px)]'} py-[2px] rounded-[clamp(9px,1vw,14px)] border-2 bg-gradient-to-b from-[#fff1a8] via-[#f5c342] via-40% to-[#9e5d06] transition-all duration-100 font-extrabold text-[#2a1500] [text-shadow:0_1px_0_rgba(255,255,255,0.45)] ${
          active ? 'border-[#bbf7d0]' : 'border-[#fff6c2]'
        } ${
          isSunk
            ? 'translate-y-[3px] shadow-[0_1px_0_#663a04,inset_0_2px_4px_rgba(0,0,0,0.35)]'
            : active
              ? 'translate-y-0 shadow-[0_4px_0_#663a04,0_0_18px_rgba(34,224,90,0.85),inset_0_2px_3px_rgba(255,255,255,0.7)]'
              : 'translate-y-0 shadow-[0_4px_0_#663a04,0_0_12px_rgba(255,211,77,0.35),inset_0_2px_3px_rgba(255,255,255,0.65)]'
        }`}
      >
        <span
          className={`absolute top-1 right-[5px] w-1.5 h-1.5 rounded-full ${
            active ? 'bg-[#4ade80] shadow-[0_0_8px_#22c55e]' : 'bg-[#fff8cc] shadow-[0_0_6px_#ffd34d]'
          }`}
        />
        <I
          size={17}
          color="#2a1500"
          strokeWidth={2.4}
          className={isAndroid ? 'w-[clamp(12px,1.1vw,16px)] h-[clamp(12px,1.1vw,16px)]' : isIPhone ? 'w-[clamp(18px,1.7vw,24px)] h-[clamp(18px,1.7vw,24px)]' : 'w-[clamp(14px,1.35vw,20px)] h-[clamp(14px,1.35vw,20px)]'}
        />
        <span className="whitespace-nowrap">{label}</span>
      </button>
    </div>
  )
}

function FlipTile({ value, urgent, large = false }) {
  return (
    <div className={`relative ${large ? isIPhone ? 'h-[clamp(62px,6.2vw,78px)] w-[clamp(48px,5vw,64px)]' : 'h-[clamp(52px,5.2vw,66px)] w-[clamp(42px,4.4vw,56px)]' : 'h-[clamp(34px,3.5vw,48px)] w-[clamp(28px,2.8vw,38px)]'} perspective-900`}>
      {/* Top calendar binder rings */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-[3px] inset-x-1.5 z-[4] flex justify-between">
        <span className="h-[5px] w-[3px] rounded-full bg-gradient-to-b from-[#fff6c2] to-[#b8730a] shadow-sm" />
        <span className="h-[5px] w-[3px] rounded-full bg-gradient-to-b from-[#fff6c2] to-[#b8730a] shadow-sm" />
      </div>

      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={value}
          initial={{ rotateX: 90, opacity: 0.25 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={{ rotateX: -90, opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-[7px] border shadow-[0_5px_8px_rgba(0,0,0,0.88),inset_0_1px_1px_rgba(255,255,255,0.28)] [transform-origin:center_center] ${
            urgent
              ? 'border-[#ff7b7b]/85 bg-gradient-to-b from-[#541421] via-[#2e0911] to-[#1a0308] text-[#ff8a8a]'
              : 'border-[#ffd34d]/85 bg-gradient-to-b from-[#3b1966] via-[#1f0a3b] to-[#0f031c] text-[#ffe875]'
          }`}
        >
          {/* Top-half calendar paper sheen */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-white/[0.08]" />
          {/* Center calendar fold line + gold rivets */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 z-[2] h-[1.5px] -translate-y-1/2 bg-black/85 border-b border-white/15"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[2px] top-1/2 z-[3] h-[5px] w-[3px] -translate-y-1/2 rounded-full bg-[#ffd34d]/90"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-[2px] top-1/2 z-[3] h-[5px] w-[3px] -translate-y-1/2 rounded-full bg-[#ffd34d]/90"
          />
          <span className={`relative z-[1] font-extrabold tabular-nums ${large && isIPhone ? 'text-[clamp(23px,2.3vw,32px)]' : 'text-[clamp(18px,1.9vw,27px)]'} leading-none [text-shadow:0_2px_4px_rgba(0,0,0,0.95)]`}>
            {value}
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default function ControlBar({ g }) {
  const [pressed, setPressed] = useState(false)
  const secStr = g.phase === 'dealing' ? '--' : String(g.time).padStart(2, '0')
  const urgent = g.phase === 'betting' && g.time <= 5
  const canBet = g.phase === 'betting' && !g.locked && g.total > 0
  const isSunk = pressed || g.locked

  return (
    <footer className={`fixed left-0 right-0 bottom-0 z-25 flex items-end justify-between gap-[clamp(8px,1.2vw,18px)] ${isAndroid ? 'px-[clamp(2px,0.3vw,4px)] origin-bottom scale-[0.88]' : 'px-[clamp(10px,1.8vw,28px)]'} pb-[clamp(8px,1.2vh,16px)]`}>
      {/* Round ID outside the footer frame on the left */}
      <div
        className={`pb-[clamp(8px,1.2vh,16px)] shrink-0 ${isIPhone ? 'translate-x-[24px]' : ''}`}
        style={isAndroid ? { position: 'relative', left: -44 } : undefined}
      >
        <StatBox I={Hash} label="Round ID" value={`#${g.roundId}`} large={isIPhone} />
      </div>

      {/* Center Footer PNG frame wrapping Total Bet, Win Amount, Place Bet, Clear, and Repeat */}
      <div className={`relative flex-1 min-w-0 ${isIPhone || isAndroid ? 'max-w-[1120px]' : 'max-w-[1020px]'} min-h-[clamp(82px,10.5vh,120px)] flex ${isAndroid ? 'flex-nowrap gap-[clamp(4px,0.6vw,8px)] px-[clamp(6px,0.8vw,12px)]' : isIPhone ? 'flex-wrap gap-[clamp(4px,0.7vw,10px)] px-[clamp(18px,2.8vw,44px)]' : 'flex-wrap gap-[clamp(8px,1.2vw,18px)] px-[clamp(18px,2.8vw,44px)]'} items-center justify-evenly pt-[clamp(6px,1vh,12px)] pb-[clamp(18px,2.8vh,34px)]`}>
        <div
          aria-hidden="true"
          className={`absolute ${isIPhone ? 'left-[4%] right-[4%]' : isAndroid ? 'left-[-8%] right-[-8%]' : 'inset-x-0'} ${isIPhone ? 'bottom-[clamp(-88px,-9.5vh,-62px)] h-[clamp(280px,36vh,400px)] bg-[length:100%_100%]' : isAndroid ? 'bottom-[clamp(-76px,-8vh,-50px)] h-[clamp(180px,24vh,260px)] bg-[length:100%_100%]' : 'bottom-[clamp(-56px,-6.5vh,-32px)] h-[clamp(200px,27vh,300px)] bg-[length:100%_100%]'} bg-no-repeat bg-bottom pointer-events-none z-0`}
          style={{ backgroundImage: `url(${footerBackground})` }}
        />

        <div className={`relative z-[1] flex ${isAndroid ? 'flex-nowrap gap-[clamp(4px,0.5vw,7px)]' : isIPhone ? 'flex-wrap gap-[clamp(4px,0.7vw,10px)] px-[clamp(14px,2vw,24px)]' : 'flex-wrap gap-[clamp(8px,1.2vw,18px)]'} items-center justify-evenly w-full ${isIPhone ? '-translate-y-[30px]' : isAndroid ? 'translate-y-[8px]' : ''}`}>
          <StatBox I={Wallet} label="Total Bet" value={fmt(g.total)} compact={isAndroid} />

          {/* Place Bet 3D Green Button-in-Button with Light */}
          <div className={`${isAndroid ? 'p-[2px]' : 'p-1'} rounded-[clamp(13px,1.4vw,19px)] bg-gradient-to-b from-[#071b0e] to-[#123820] border-2 border-[#ffd34d] shadow-[inset_0_3px_6px_rgba(0,0,0,0.85),0_4px_10px_rgba(0,0,0,0.6)] shrink-0`}>
            <button
              onClick={g.lock}
              disabled={!canBet}
              onPointerDown={() => canBet && setPressed(true)}
              onPointerUp={() => setPressed(false)}
              onPointerLeave={() => setPressed(false)}
              className={`flex items-center justify-center ${isAndroid ? 'gap-[clamp(3px,0.4vw,6px)] h-[clamp(30px,3.3vw,44px)] px-[clamp(7px,0.9vw,13px)] text-[clamp(10px,0.95vw,14px)]' : isIPhone ? 'gap-[clamp(7px,0.9vw,12px)] h-[clamp(50px,5.5vw,70px)] px-[clamp(17px,2vw,30px)] text-[clamp(16px,1.7vw,24px)]' : 'gap-[clamp(6px,0.8vw,10px)] h-[clamp(36px,4.1vw,56px)] px-[clamp(14px,1.7vw,26px)] text-[clamp(13px,1.45vw,21px)]'} rounded-[clamp(10px,1.1vw,15px)] border-2 transition-all duration-150 font-['Cinzel',serif] font-black tracking-[0.08em] uppercase whitespace-nowrap disabled:opacity-100 ${
                canBet
                  ? 'border-[#bbf7d0] bg-gradient-to-b from-[#6eff9e] via-[#22c55e] via-40% to-[#0d5226] text-[#fffbeb] [text-shadow:0_2px_3px_rgba(0,0,0,0.7),0_0_12px_rgba(255,240,170,0.55)]'
                  : 'border-[#2d5a3e] bg-gradient-to-b from-[#274e35] via-[#183523] via-60% to-[#0f2317] text-[#94b8a0] [text-shadow:0_1px_2px_rgba(0,0,0,0.6)]'
              } ${
                canBet
                  ? isSunk
                    ? 'translate-y-[3px] shadow-[0_1px_0_#073818,0_0_10px_rgba(34,224,90,0.45),inset_0_2px_4px_rgba(0,0,0,0.35)]'
                    : 'translate-y-0 shadow-[0_4px_0_#073818,0_0_20px_rgba(34,224,90,0.85),inset_0_2px_3px_rgba(255,255,255,0.65)]'
                  : `${isSunk ? 'translate-y-[3px]' : 'translate-y-0'} shadow-[0_1px_0_#06140b,inset_0_2px_4px_rgba(0,0,0,0.55)]`
              }`}
            >
              <span
                className={`${isAndroid ? 'w-[clamp(6px,0.6vw,9px)] h-[clamp(6px,0.6vw,9px)]' : 'w-[clamp(8px,0.8vw,11px)] h-[clamp(8px,0.8vw,11px)]'} rounded-full border transition-all duration-150 shrink-0 ${
                  canBet
                    ? 'bg-[#dcfce7] border-[#86efac] shadow-[0_0_8px_#4ade80,0_0_16px_#22c55e]'
                    : 'bg-[#143320] border-[#244a32] shadow-none'
                }`}
              />
              {g.locked ? 'Bet Locked' : 'Place Bet'}
            </button>
          </div>

          <ActionBtn I={Trash2} label="Clear" onClick={g.clear} />
          <ActionBtn I={RefreshCw} label="Repeat" onClick={g.repeat} />
          <StatBox I={Trophy} label="Win Amount" value={fmt(g.winAmount)} compact={isAndroid} />
        </div>
      </div>

      {/* Bigger Luxury 3D Flip-Calendar Next Round In Timer */}
      <div
        className={`${outerGoldShellCls} mb-[clamp(4px,0.8vh,10px)] ${isIPhone ? '-translate-x-[24px]' : ''}`}
        style={isAndroid ? { position: 'relative', left: 44 } : undefined}
      >
        <div className={`relative flex flex-col items-center justify-center overflow-hidden rounded-[clamp(10px,1.1vw,15px)] border border-[#fff6c2]/75 bg-[radial-gradient(circle_at_50%_15%,#38165e_0%,#160729_65%,#080212_100%)] ${isIPhone ? 'py-[clamp(12px,1.3vh,18px)] px-[clamp(22px,2.4vw,36px)]' : 'py-[clamp(5px,0.75vh,10px)] px-[clamp(12px,1.5vw,22px)]'} shadow-[inset_0_2px_8px_rgba(0,0,0,0.85),0_0_18px_rgba(255,211,77,0.35)]`}>
          <div className="relative z-[1] mb-1.5 flex items-center gap-1.5 whitespace-nowrap">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                g.phase === 'dealing'
                  ? 'bg-[#f59e0b] shadow-[0_0_8px_#f59e0b] animate-pulse'
                  : urgent
                    ? 'bg-[#ff5a5a] shadow-[0_0_8px_#ff5a5a] animate-ping'
                    : 'bg-[#4ade80] shadow-[0_0_8px_#4ade80]'
              }`}
            />
            <span             className={`font-['Cinzel',serif] ${isIPhone ? 'text-[clamp(13px,1.3vw,17px)]' : 'text-[clamp(9px,0.85vw,12px)]'} font-black tracking-[0.12em] uppercase text-[#ffd34d] [text-shadow:0_1px_2px_rgba(0,0,0,0.9)]`}>
              Next Round In
            </span>
          </div>

          {/* 3D Flip-Calendar Pages: [S][S] */}
          <div className="relative z-[1] flex items-center gap-1.5">
            <FlipTile value={secStr[0]} urgent={urgent} large={isIPhone} />
            <FlipTile value={secStr[1]} urgent={urgent} large={isIPhone} />
          </div>
        </div>
      </div>
    </footer>
  )
}
