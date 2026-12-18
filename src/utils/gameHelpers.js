// Pure helpers for creating a shuffled deck and drawing a compact visual stack of bet chips.
import { SUITS, RANKS, CHIPS } from '../constants/gameConstants'

// Build a standard 52-card deck and shuffle it in place with Fisher-Yates.
export const buildDeck = () => {
  const d = []
  for (const [suit, color] of SUITS) {
    for (const rank of RANKS) d.push({ rank, suit, color })
  }
  for (let i = d.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[d[i], d[j]] = [d[j], d[i]]
  }
  return d
}

// Represent a bet as up to seven large-value chips for the table display.
export const stackOf = amt => {
  const out = []
  let r = amt
  for (const c of [...CHIPS].reverse()) {
    while (r >= c.v && out.length < 7) {
      out.push(c)
      r -= c.v
    }
  }
  return out
}
