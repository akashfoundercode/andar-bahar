// Create the game's sound effects with the browser Web Audio API; no audio files are required.
let ctx = null, muted = false
// Reuse one audio context and resume it when the browser has suspended sound playback.
const ac = () => { try { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); return ctx } catch { return null } }
// Play a short oscillator tone for clicks, countdown ticks, and wins.
const tone = (f, d, type = 'sine', vol = 0.12, t0 = 0, slide) => {
  const a = ac(); if (!a || muted) return
  const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + t0
  o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d)
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d)
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + d + 0.02)
}
// Generate filtered noise for a card-flip sound.
const noise = (d, vol = 0.15, hp = 2000) => {
  const a = ac(); if (!a || muted) return
  const buf = a.createBuffer(1, a.sampleRate * d, a.sampleRate), data = buf.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length)
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain()
  f.type = 'highpass'; f.frequency.value = hp; g.gain.value = vol
  s.buffer = buf; s.connect(f).connect(g).connect(a.destination); s.start()
}
export const sfx = {
  // Keep the sound controls in one small API for the game hook and Settings dialog.
  setMuted: m => { muted = m }, isMuted: () => muted,
  flip: () => noise(0.12, 0.2, 3000),
  chip: () => { tone(2400, 0.07, 'triangle', 0.1); tone(3300, 0.05, 'triangle', 0.07, 0.03) },
  tick: () => tone(900, 0.06, 'square', 0.05),
  win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.35, 'triangle', 0.12, i * 0.11)),
}
