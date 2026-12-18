// Physical-looking playing card used for each dealt Andar/Bahar card.
import { motion } from 'framer-motion'
import { PlayingCardFace } from '../../pages/Game/components/JokerCard3D'

const backs = {
  pink: '#f09aa3',
  red: '#8f1020',
  gold: '#3b0f73',
}

export default function Card({ card, faceUp = true, w = 62, back = 'pink', revealDelay = 0 }) {
  const h = w * 1.4
  const faceStyle = {
    position: 'absolute',
    inset: 0,
    overflow: 'hidden',
    borderRadius: Math.max(5, w * 0.1),
    backfaceVisibility: 'hidden',
    WebkitBackfaceVisibility: 'hidden',
  }

  return (
    <div style={{ width: w, height: h, perspective: 900, filter: 'drop-shadow(0 8px 7px rgba(0,0,0,.65))' }}>
      <motion.div
        initial={{ rotateY: 180 }}
        animate={{ rotateY: faceUp ? 0 : 180 }}
        transition={{ duration: 0.52, delay: revealDelay, ease: [0.22, 1, 0.36, 1] }}
        style={{ position: 'relative', width: '100%', height: '100%', transformStyle: 'preserve-3d' }}
      >
        {[4, 2, 0].map((depth, index) => (
          <div
            key={depth}
            aria-hidden="true"
            style={{
              ...faceStyle,
              transform: `translateZ(${-depth}px)`,
              background: index === 2
                ? 'linear-gradient(135deg,#fffdf5,#ddd4c2 48%,#fffdf5)'
                : 'linear-gradient(135deg,#c8bda8,#fffdf5 45%,#a99d88)',
              border: '1px solid rgba(95,75,45,.4)',
            }}
          />
        ))}

        <div
          style={{
            ...faceStyle,
            transform: 'translateZ(1px)',
            padding: Math.max(1, w * 0.035),
            background: 'linear-gradient(145deg,#fffdf7,#eee7da)',
            border: '1px solid rgba(255,255,255,.9)',
            boxShadow: 'inset 0 0 3px rgba(30,20,10,.2)',
          }}
        >
          {card && <PlayingCardFace card={card} />}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              background: 'linear-gradient(115deg,rgba(255,255,255,.34),transparent 30%,transparent 72%,rgba(0,0,0,.06))',
            }}
          />
        </div>

        <div
          style={{
            ...faceStyle,
            transform: 'rotateY(180deg) translateZ(1px)',
            padding: Math.max(2, w * 0.06),
            background: 'linear-gradient(145deg,#ffe5e7,#ef9ca5 50%,#c65c69)',
            border: '1px solid #fff0f1',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: Math.max(3, w * 0.06),
              border: '1px solid rgba(255,235,237,.9)',
              display: 'grid',
              placeItems: 'center',
              background: `repeating-linear-gradient(45deg,rgba(255,255,255,.12) 0 2px,transparent 2px 6px),radial-gradient(circle at 50% 35%,${backs[back]},#8d2634)`,
              boxShadow: 'inset 0 0 8px rgba(0,0,0,.65)',
            }}
          >
            <div
              style={{
                width: '68%',
                height: '78%',
                border: '1px solid rgba(255,235,237,.75)',
                display: 'grid',
                placeItems: 'center',
                color: '#fff0f1',
                fontFamily: 'Georgia,serif',
                fontSize: w * 0.34,
                fontWeight: 900,
                textShadow: '0 2px 4px #000',
              }}
            >
              A♥
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
