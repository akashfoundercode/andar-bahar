// Ornate Gold & Crimson 3D Casino Card Dispenser Machine (with glass rails, blue deck, gold spade & slow card ejection)
import { motion } from 'framer-motion'

// Crisp vector SVG suit shapes so cards look identical and razor-sharp at every size
function SuitSvg({ suit, color, size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} className="block shrink-0">
      {suit === '♠' && (
        <path d="M12 2C9 6.2 4 9.5 4 14a4.2 4.2 0 0 0 6.8 3.3c-.2 1.6-.9 3-2 4.2h6.4c-1.1-1.2-1.8-2.6-2-4.2A4.2 4.2 0 0 0 20 14c0-4.5-5-7.8-8-12Z" />
      )}
      {suit === '♥' && (
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      )}
      {suit === '♦' && <path d="M12 2L20 12L12 22L4 12Z" />}
      {suit === '♣' && (
        <path d="M12 2.5a3.8 3.8 0 0 0-3.8 3.8c0 1.1.5 2.1 1.2 2.8a3.8 3.8 0 0 0-5.4 3.5A3.8 3.8 0 0 0 7.8 16.4c1.2 0 2.2-.5 2.9-1.3-.2 1.8-.9 3.5-2.1 4.9h6.8c-1.2-1.4-1.9-3.1-2.1-4.9.7.8 1.7 1.3 2.9 1.3a3.8 3.8 0 0 0 3.8-3.8 3.8 3.8 0 0 0-5.4-3.5c.7-.7 1.2-1.7 1.2-2.8A3.8 3.8 0 0 0 12 2.5Z" />
      )}
    </svg>
  )
}

export function PlayingCardFace({ card, w = 110 }) {
  const isRed = card?.color === '#d11' || card?.suit === '♥' || card?.suit === '♦'
  const ink = isRed ? '#c8102e' : '#11131a'
  const rankSize = Math.max(13, Math.round(w * 0.22))
  const cornerSuitSize = Math.max(8, Math.round(w * 0.12))
  const centerSuitSize = Math.max(20, Math.round(w * 0.38))

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[inherit] border border-[#d6c8ad] bg-[radial-gradient(circle_at_35%_25%,#ffffff_0%,#fcf9f2_68%,#efe7d6_100%)] shadow-[inset_0_0_5px_rgba(0,0,0,0.08)]">
      {card && (
        <>
          {/* Top-Left Big Number/Letter + Suit */}
          <div
            className="absolute left-[7%] top-[4%] flex flex-col items-center leading-none font-black"
            style={{ color: ink, fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            <span className="tracking-tighter" style={{ fontSize: rankSize }}>
              {card.rank}
            </span>
            <SuitSvg suit={card.suit} color={ink} size={cornerSuitSize} />
          </div>

          {/* Single Big Crisp Center Shape */}
          <div className="flex items-center justify-center drop-shadow-[0_2px_4px_rgba(0,0,0,0.16)]">
            <SuitSvg suit={card.suit} color={ink} size={centerSuitSize} />
          </div>

          {/* Bottom-Right Mirrored Big Number/Letter + Suit */}
          <div
            className="absolute right-[7%] bottom-[4%] flex flex-col items-center leading-none font-black rotate-180"
            style={{ color: ink, fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            <span className="tracking-tighter" style={{ fontSize: rankSize }}>
              {card.rank}
            </span>
            <SuitSvg suit={card.suit} color={ink} size={cornerSuitSize} />
          </div>
        </>
      )}
    </div>
  )
}

function OrnateMachine3D({ cardKey }) {
  return (
    <div className="relative w-[204px] h-[126px] select-none pointer-events-none">
      {/* Heavy Table Contact Shadow */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[96%] h-[22px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.45)_55%,transparent_80%)]" />

      {/* Golden Light Beams rising from the top deck */}
      <motion.div
        key={`beams-${cardKey}`}
        initial={{ opacity: 0.9, scaleY: 0.7 }}
        animate={{ opacity: [0.55, 0.95, 0.55], scaleY: [0.92, 1.08, 0.92] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-1/2 -top-[28px] -translate-x-1/2 w-[112px] h-[66px] bg-[linear-gradient(180deg,transparent_0%,rgba(255,220,90,0.45)_55%,rgba(255,235,140,0.8)_100%)] blur-[5px]"
      />

      {/* Detailed 3D Gold & Crimson Casino Card Machine SVG */}
      <svg viewBox="0 0 320 200" className="relative z-[1] w-full h-full drop-shadow-[0_8px_16px_rgba(0,0,0,0.75)]">
        <defs>
          <linearGradient id="mGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff7be" />
            <stop offset="28%" stopColor="#f9c83c" />
            <stop offset="68%" stopColor="#c77d0b" />
            <stop offset="100%" stopColor="#6b3b04" />
          </linearGradient>
          <linearGradient id="mGoldV" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff8c9" />
            <stop offset="40%" stopColor="#f5c034" />
            <stop offset="85%" stopColor="#b86d08" />
            <stop offset="100%" stopColor="#5c3102" />
          </linearGradient>
          <linearGradient id="mRed" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e11d2e" />
            <stop offset="55%" stopColor="#9e0918" />
            <stop offset="100%" stopColor="#52030b" />
          </linearGradient>
          <linearGradient id="mGlass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(220,240,255,0.65)" />
            <stop offset="50%" stopColor="rgba(160,200,255,0.22)" />
            <stop offset="100%" stopColor="rgba(255,230,150,0.35)" />
          </linearGradient>
          <linearGradient id="mCavity" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#070306" />
            <stop offset="70%" stopColor="#1b0d06" />
            <stop offset="100%" stopColor="#422209" />
          </linearGradient>
        </defs>

        {/* Bottom Crimson & Gold Oval Base */}
        <ellipse cx="160" cy="172" rx="146" ry="22" fill="url(#mGold)" stroke="#fff6be" strokeWidth="2" />
        <ellipse cx="160" cy="166" rx="142" ry="20" fill="url(#mRed)" stroke="#ffd34d" strokeWidth="2" />
        {/* Base Gold Rivets */}
        <circle cx="52" cy="173" r="4" fill="url(#mGoldV)" stroke="#fff6be" strokeWidth="1" />
        <circle cx="268" cy="173" r="4" fill="url(#mGoldV)" stroke="#fff6be" strokeWidth="1" />

        {/* Right Quilted Red Leather Side Panel (3D Depth) */}
        <path d="M248 76 L290 92 L292 152 L248 162 Z" fill="url(#mRed)" stroke="url(#mGold)" strokeWidth="4" />
        {[106, 126, 144].map((y, idx) => (
          <g key={y}>
            <circle cx={264 + idx * 3} cy={y} r="2.6" fill="#ffd34d" />
            <circle cx={279} cy={y + 4} r="2.6" fill="#ffd34d" />
          </g>
        ))}

        {/* Clear Glass Side Rails (Top Tray) */}
        <path d="M68 62 Q72 22 104 20 L108 58 L68 68 Z" fill="url(#mGlass)" stroke="url(#mGold)" strokeWidth="3.5" />
        <path d="M214 20 Q246 22 252 62 L212 68 L214 20 Z" fill="url(#mGlass)" stroke="url(#mGold)" strokeWidth="3.5" />

        {/* Stacked Blue Playing Card Deck inside Machine */}
        <rect x="92" y="42" width="136" height="32" rx="6" fill="#e8e2d5" stroke="#b8ae99" strokeWidth="1.5" />
        <rect x="92" y="37" width="136" height="28" rx="6" fill="#f7f3eb" stroke="#ccc2ae" strokeWidth="1.2" />
        <rect x="95" y="33" width="130" height="24" rx="5" fill="#1745b8" stroke="#ffffff" strokeWidth="2" />
        <rect x="101" y="37" width="118" height="16" rx="3" fill="none" stroke="#93c5fd" strokeWidth="1.2" strokeDasharray="3 2" />

        {/* Main Curved Gold Machine Front Frame */}
        <path
          d="M42 158 C42 94, 58 62, 88 60 L232 60 C262 62, 278 94, 278 158 L244 162 L244 114 C244 102, 234 96, 222 96 L98 96 C86 96, 76 102, 76 114 L76 162 Z"
          fill="url(#mGold)"
          stroke="#fff6c2"
          strokeWidth="2.5"
        />

        {/* Side Pillar Vent Slots */}
        {[128, 136, 144].map(y => (
          <g key={y}>
            <rect x="52" y={y} width="14" height="3.5" rx="1.5" fill="#2b1402" />
            <rect x="254" y={y} width="14" height="3.5" rx="1.5" fill="#2b1402" />
          </g>
        ))}

        {/* Black Ornamental Header Plate + Gold Spade & Filigree */}
        <path
          d="M84 68 L236 68 L244 92 L76 92 Z"
          fill="#12090c"
          stroke="#ffd34d"
          strokeWidth="2"
        />
        {/* Left & Right Gold Scrolls */}
        <path d="M96 81 C106 73, 118 88, 130 79" fill="none" stroke="url(#mGoldV)" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M224 81 C214 73, 202 88, 190 79" fill="none" stroke="url(#mGoldV)" strokeWidth="3.5" strokeLinecap="round" />
        {/* Center Gold Spade Emblem */}
        <path
          d="M160 64 C160 64, 146 76, 146 84 C146 89, 151 92, 156 89 L154 95 L166 95 L164 89 C169 92, 174 89, 174 84 C174 76, 160 64, 160 64 Z"
          fill="url(#mGoldV)"
          stroke="#fff7c2"
          strokeWidth="1.4"
        />

        {/* Recessed Front Cavity with Stacked Playing Cards Inside & Golden Tray Lip */}
        <path d="M84 102 L236 102 L236 154 L84 154 Z" fill="url(#mCavity)" stroke="#ffd34d" strokeWidth="2" />
        {/* Visible Playing Card Stack resting inside the front black mouth */}
        <g>
          <rect x="102" y="136" width="116" height="14" rx="3" fill="#dcd4c4" stroke="#9f9583" strokeWidth="1" />
          <rect x="104" y="130" width="112" height="14" rx="3" fill="#ece6da" stroke="#b5ab99" strokeWidth="1" />
          <rect x="106" y="124" width="108" height="14" rx="3" fill="#1745b8" stroke="#ffffff" strokeWidth="1.6" />
          <rect x="112" y="127" width="96" height="8" rx="2" fill="none" stroke="#93c5fd" strokeWidth="1" strokeDasharray="3 2" />
        </g>
        <path d="M74 152 L246 152 L236 164 L84 164 Z" fill="url(#mGoldV)" stroke="#fff6c2" strokeWidth="1.5" />
      </svg>
    </div>
  )
}

export default function JokerCard3D({ card, faceUp = true, matched = false, w = 104 }) {
  const h = Math.round(w * 1.4)
  const cardKey = card ? `${card.rank}${card.suit}` : 'empty'

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Golden spotlight aura behind machine & card */}
      <motion.div
        animate={{
          opacity: matched ? [0.75, 1, 0.75] : [0.45, 0.75, 0.45],
          scale: matched ? [1, 1.1, 1] : [0.98, 1.03, 0.98],
        }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-2 h-[220px] w-[240px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,215,90,0.48)_0%,rgba(255,160,25,0.14)_48%,transparent_72%)] blur-[8px]"
      />

      {/* ORNATE 3D GOLD & CRIMSON MACHINE PLANTED ON THE TABLE */}
      <div className="relative z-[3]">
        <OrnateMachine3D cardKey={cardKey} />
      </div>

      {/* PRINTER-STYLE PAPER EXTRUSION: card feeds straight out of the front machine slot inch-by-inch */}
      {card && (
        <div className="pointer-events-none absolute top-[94px] left-1/2 z-[9] -translate-x-1/2">
          <motion.div
            key={`beam-${cardKey}`}
            initial={{ opacity: 0.95, scaleX: 0.35 }}
            animate={{ opacity: [0.95, 1, 0], scaleX: [0.35, 1, 0.9] }}
            transition={{ duration: 1.15, times: [0, 0.72, 1], ease: 'easeOut' }}
            className="h-[3px] w-[118px] rounded-full bg-[linear-gradient(90deg,transparent,#ffd34d,#fff8cc,#ffd34d,transparent)] shadow-[0_0_12px_#ffd34d,0_0_20px_#f59e0b]"
          />
        </div>
      )}

      {card && (
        <div
          className="absolute top-[94px] left-1/2 z-[8] -translate-x-1/2"
          style={{ width: w, height: h, perspective: 1200 }}
        >
          <motion.div
            key={cardKey}
            initial={{ y: -(h - 14), scale: 0.92, opacity: 1, rotateX: 14, clipPath: 'inset(92% 0% 0% 0%)' }}
            animate={{ y: 0, scale: 1, opacity: 1, rotateX: 8, clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full"
          >
            <div
              className={`h-full w-full overflow-hidden rounded-[12px] border-[2px] bg-[linear-gradient(145deg,#ffffff_0%,#faf5ea_65%,#ece2ce_100%)] p-[4px] ${
                matched
                  ? 'border-[#6dff9a] shadow-[0_14px_26px_rgba(0,0,0,0.75),0_0_32px_rgba(109,255,154,0.8)]'
                  : 'border-[#ffd34d] shadow-[0_14px_26px_rgba(0,0,0,0.75),0_0_24px_rgba(255,215,85,0.5)]'
              }`}
            >
              <PlayingCardFace card={card} w={w - 8} />
            </div>
          </motion.div>
        </div>
      )}

      {/* Table Contact Shadow under Landed Card */}
      <div className="pointer-events-none absolute top-[242px] left-1/2 h-[12px] w-[104px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.88)_0%,transparent_74%)]" />

      {/* Premium 3D Button-in-Button Gold Nameplate */}
      <div className="relative z-[6] mt-[140px] rounded-[14px] border-2 border-[#ffd34d] bg-[linear-gradient(180deg,#241302_0%,#3d2105_100%)] p-[3px] shadow-[inset_0_2px_5px_rgba(0,0,0,0.85),0_6px_14px_rgba(0,0,0,0.75)]">
        <div className="flex h-[30px] min-w-[168px] items-center justify-center gap-2 rounded-[10px] border border-[#fff6c2]/80 bg-[linear-gradient(180deg,#fff1a8_0%,#f5c342_38%,#d68e13_82%,#9e5d06_100%)] px-3.5 shadow-[0_3px_0_#663a04,inset_0_2px_3px_rgba(255,255,255,0.65)]">
          <span className="h-[6px] w-[6px] rounded-full bg-[#2a1500]/70 shadow-[0_1px_0_rgba(255,255,255,0.5)]" />
          <span className="font-[Cinzel,serif] text-[16px] font-black tracking-[0.06em] text-[#2a1500] [text-shadow:0_1px_0_rgba(255,255,255,0.45)]">
            JOKER CARD
          </span>
          <span className="h-[6px] w-[6px] rounded-full bg-[#2a1500]/70 shadow-[0_1px_0_rgba(255,255,255,0.5)]" />
        </div>
      </div>
    </div>
  )
}
