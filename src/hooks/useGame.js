// Owns the round state and game rules so screen components can focus on display and input.
import { useState, useEffect, useRef, useCallback } from 'react'
import { CHIPS, PLAYERS } from '../constants/gameConstants'
import { buildDeck } from '../utils/gameHelpers'
import { sfx } from '../utils/audio'

const sleep = ms => new Promise(r => setTimeout(r, ms))
const sum = b => b.andar + b.bahar
const ZERO = { andar: 0, bahar: 0 }

export default function useGame() {
  // React state is the source of truth for balances, bets, cards, and the current round.
  const [balance, setBalance] = useState(12500)
  const [roundId, setRoundId] = useState(12456789)
  const [phase, setPhase] = useState('betting')
  const [time, setTime] = useState(15)
  const [chip, setChip] = useState(100)
  const [bets, setBets] = useState(ZERO)
  const [displayBets, setDisplayBets] = useState(ZERO)
  const [locked, setLocked] = useState(false)
  const [lastBets, setLastBets] = useState(null)
  const [joker, setJoker] = useState(null)
  const [cards, setCards] = useState({ andar: [], bahar: [] })
  const [winner, setWinner] = useState(null)
  const [winAmount, setWinAmount] = useState(0)
  const [history, setHistory] = useState([])
  const [last5, setLast5] = useState(['A', 'B', 'A', 'B', 'A'])
  const [auto, setAuto] = useState(false)
  const [flying, setFlying] = useState([])
  const [toast, setToast] = useState('')
  const deckRef = useRef([])
  // Keep the latest state available to asynchronous timers and card-dealing work.
  const S = useRef({})
  S.current = { balance, bets, locked, lastBets, auto, phase, roundId }

  const say = useCallback(m => { setToast(m); setTimeout(() => setToast(''), 1600) }, [])

  // Count down once per second, except while the cards are being dealt.
  useEffect(() => {
    if (phase === 'dealing') return
    const id = setInterval(() => setTime(t => Math.max(0, t - 1)), 1000)
    return () => clearInterval(id)
  }, [phase])

  useEffect(() => { if (phase === 'betting' && time > 0 && time <= 5) sfx.tick() }, [time, phase])

  // Move from betting to dealing, then start the next round after the result is shown.
  useEffect(() => {
    if (time > 0) return
    if (phase === 'betting') {
      if (sum(S.current.bets) > 0) { setLastBets(S.current.bets); setLocked(true) }
      setPhase('dealing')
    } else if (phase === 'result') {
      setRoundId(r => r + 1); setTime(15); setPhase('betting')
    }
  }, [time, phase])

  // Prepare a shuffled round, restore eligible autoplay bets, and animate simulated player chips.
  useEffect(() => {
    if (phase !== 'betting') return
    const deck = buildDeck(); deckRef.current = deck
    setJoker(deck[0]); setCards({ andar: [], bahar: [] }); setWinner(null); setWinAmount(0)
    setBets(ZERO); setLocked(false); setFlying([])
    const { auto: a, lastBets: lb, balance: bal } = S.current
    if (a && lb && sum(lb) <= bal) {
      setBets(lb); setDisplayBets(lb); setBalance(b => b - sum(lb)); setLocked(true)
    }
    else if (a) setAuto(false)
    const ids = []
    for (let k = 0; k < 9; k++) ids.push(setTimeout(() => {
      const p = PLAYERS[Math.floor(Math.random() * 6)], id = Math.random()
      setFlying(f => [...f, { id, from: p.pos, side: Math.random() < 0.5 ? 'andar' : 'bahar', chip: CHIPS[Math.floor(Math.random() * 4)] }])
      sfx.chip()
    }, 500 + Math.random() * 10500))
    return () => ids.forEach(clearTimeout)
  }, [phase])

  // Deal alternating cards until one matches the joker, then settle the winning bet.
  useEffect(() => {
    if (phase !== 'dealing') return
    let alive = true
    ;(async () => {
      const deck = deckRef.current, a = [], b = []
      sfx.flip(); await sleep(1150)
      let win = null
      for (let i = 1; i < deck.length && alive; i++) {
        const side = i % 2 ? 'andar' : 'bahar', c = deck[i]
        ;(side === 'andar' ? a : b).push(c)
        setCards({ andar: [...a], bahar: [...b] }); sfx.flip()
        if (c.rank === deck[0].rank) { win = side; break }
        await sleep(720)
      }
      if (!alive) return
      await sleep(700); if (!alive) return
      const { bets: bt, roundId: id } = S.current
      const payout = win ? bt[win] * 2 : 0
      setWinner(win); setWinAmount(payout); setBalance(x => x + payout)
      setLast5(l => [win === 'andar' ? 'A' : 'B', ...l].slice(0, 5))
      setHistory(h => [{ id, joker: deck[0].rank + deck[0].suit, winner: win === 'andar' ? 'Andar' : 'Bahar', bet: sum(bt), win: payout }, ...h].slice(0, 30))
      sfx.win(); setTime(6); setPhase('result')
    })()
    return () => { alive = false }
  }, [phase])

  // Betting actions validate the round and balance before changing the player's chips.
  const place = side => {
    if (phase !== 'betting' || locked) return say(locked ? 'Bet locked' : 'Betting closed')
    if (balance < chip) return say('Insufficient balance')
    setDisplayBets(current => {
      const base = sum(bets) === 0 ? ZERO : current
      return { ...base, [side]: base[side] + chip }
    })
    setBalance(b => b - chip); setBets(b => ({ ...b, [side]: b[side] + chip })); sfx.chip()
  }
  const clear = () => {
    if (phase !== 'betting' || locked) return
    setBalance(b => b + sum(bets)); setBets(ZERO); setDisplayBets(ZERO)
  }
  const repeat = () => {
    if (phase !== 'betting' || locked || !lastBets) return
    const need = sum(lastBets) - sum(bets)
    if (need > balance) return say('Insufficient balance')
    setBalance(b => b - need); setBets(lastBets); setDisplayBets(lastBets); sfx.chip()
  }
  const lock = () => { if (phase === 'betting' && !locked && sum(bets) > 0) { setLocked(true); setLastBets(bets); sfx.chip() } }
  const addBalance = n => setBalance(b => b + n)

  return { balance, roundId, phase, time, chip, setChip, bets, displayBets, total: sum(bets), locked, joker, cards, winner, winAmount, history, last5, auto, setAuto, flying, toast, place, clear, repeat, lock, addBalance }
}
