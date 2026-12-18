// Reusable casino chip: show its value, color, and selected state wherever bets are displayed.
export default function Chip({ chip, size = 90, selected, onClick, style }) {
  const s = size
  return (
    <div
      onClick={onClick}
      className={`rounded-full relative transition-all duration-200 ${onClick ? 'cursor-pointer' : 'cursor-default'}`}
      style={{
        width: s,
        height: s,
        background: `repeating-conic-gradient(#fff 0 12deg,${chip.c} 12deg 45deg)`,
        boxShadow: selected
          ? '0 0 0 3px #ffd34d,0 0 28px 8px rgba(255,200,60,.9),0 8px 8px rgba(0,0,0,.5)'
          : '0 6px 6px rgba(0,0,0,.55)',
        transform: selected ? 'translateY(-10px) scale(1.12)' : 'none',
        ...style,
      }}
    >
      <div
        className="absolute inset-[15%] rounded-full border-2 border-dashed border-white/80 grid place-items-center font-extrabold [text-shadow:0_2px_3px_rgba(0,0,0,0.6)]"
        style={{
          background: `radial-gradient(circle at 35% 30%,rgba(255,255,255,.35),${chip.c} 60%)`,
          fontSize: s * 0.27,
        }}
      >
        {chip.l}
      </div>
    </div>
  )
}
