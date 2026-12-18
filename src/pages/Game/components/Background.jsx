// Decorative game-room background: create soft lights and animated particles behind the table.
import { motion } from 'framer-motion'
import { useMemo } from 'react'
export default function Background() {
  // Generate particle positions once so they do not jump around on every render.
  const dots = useMemo(() => Array.from({ length: 36 }, (_, i) => ({ i, x: Math.random() * 1672, y: Math.random() * 941, s: 4 + Math.random() * 12, d: 4 + Math.random() * 6 })), [])
  const bokeh = useMemo(() => Array.from({ length: 22 }, (_, i) => ({ i, x: Math.random() * 1672, y: 100 + Math.random() * 300, s: 20 + Math.random() * 50, c: i % 2 ? 'rgba(255,190,80,.35)' : 'rgba(190,100,255,.35)' })), [])
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'transparent' }}>
      {[160, 330, 1280, 1460].map(x => <div key={x} style={{ position: 'absolute', left: x, top: 90, width: 60, height: 330, background: 'linear-gradient(90deg,#6b4a10,#ffd36b 45%,#7a5412)', opacity: .55, borderRadius: 8, filter: 'blur(1px)' }} />)}
      {bokeh.map(b => <div key={b.i} style={{ position: 'absolute', left: b.x, top: b.y, width: b.s, height: b.s, borderRadius: '50%', background: b.c, filter: 'blur(3px)' }} />)}
      <div style={{ position: 'absolute', left: 560, top: 0, width: 550, height: 400, background: 'radial-gradient(ellipse at 50% 0%,rgba(255,215,120,.3),transparent 70%)' }} />
      {dots.map(p => (
        <motion.div key={p.i} initial={{ opacity: 0 }} animate={{ y: [0, -40, 0], opacity: [0, .9, 0] }} transition={{ duration: p.d, repeat: Infinity, delay: p.i * .2 }}
          style={{ position: 'absolute', left: p.x, top: p.y, width: p.s / 2, height: p.s / 2, borderRadius: '50%', background: '#ffd96b', boxShadow: '0 0 10px #ffc83d' }} />
      ))}
    </div>
  )
}
