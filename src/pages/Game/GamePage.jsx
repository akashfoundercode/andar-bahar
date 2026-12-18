// Main game screen: connect game state to independent Tailwind-styled HUD, table, betting controls, and dialogs.
import { useState } from 'react'
import { Crown, Volume2, VolumeX } from 'lucide-react'
import useGame from '../../hooks/useGame'
import Table, { WinEffects } from './components/Table'
import ControlBar from './components/ControlBar'
import { Logo, TopLeft, TopRight, Players } from './components/Hud'
import Modal from '../../components/Modal'
import { PLAYERS } from '../../constants/gameConstants'
import { fmt } from '../../utils/currencyFormatter'
import { sfx } from '../../utils/audio'

const goldBtnCls = 'px-[18px] py-2.5 m-1.5 rounded-xl bg-gradient-to-b from-[#ffe27a] to-[#c68a1a] border-0 text-[#2a1500] font-bold'
const isAndroid = /Android/i.test(navigator.userAgent)

export default function GamePage() {
  const g = useGame()
  const [modal, setModal] = useState(null)
  const [muted, setMuted] = useState(false)
  const close = () => setModal(null)
  const rank = [...PLAYERS.map(p => ({ n: p.name, b: p.bal, isYou: false })), { n: 'Akash Rai', b: g.balance, isYou: true }].sort((a, b) => b.b - a.b)

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-20 flex items-start justify-between px-[clamp(8px,1.4vw,22px)] pt-[clamp(6px,1vw,14px)] pointer-events-none [&>*]:pointer-events-auto ${isAndroid ? 'origin-top scale-[0.88]' : ''}`}>
        <TopLeft g={g} open={setModal} />
        <Logo />
        <TopRight g={g} open={setModal} />
      </header>

      <main className="fixed inset-0 z-10 flex items-center justify-between gap-2 px-[clamp(6px,1vw,18px)] pt-[clamp(78px,12.5vh,130px)] pb-[clamp(94px,14.5vh,142px)]">
        <Players side="left" />
        <Table g={g} />
        <Players side="right" />
      </main>

      <ControlBar g={g} />

      <WinEffects g={g} />

      {g.toast && (
        <div className="fixed left-1/2 bottom-[clamp(90px,16vh,150px)] -translate-x-1/2 min-w-[220px] max-w-[90vw] text-center z-40 bg-black/85 border-2 border-[#ffd34d] rounded-[14px] px-[18px] py-2 text-[clamp(14px,1.4vw,20px)] font-semibold">
          {g.toast}
        </div>
      )}

      {modal === 'ranking' && (
        <Modal title="Ranking" onClose={close}>
          <div className="mb-4 flex items-center justify-between rounded-2xl border border-[#ffd34d]/25 bg-[#10071b]/70 px-5 py-3">
            <div>
              <div className="font-['Cinzel',serif] text-base font-bold text-[#ffe79b]">Live Leaderboard</div>
              <div className="mt-0.5 text-xs text-white/50">Ranked by current balance</div>
            </div>
            <div className="rounded-full border border-[#ffd34d]/40 bg-[#2c1640] px-3 py-1 text-xs font-bold tracking-wider text-[#ffe79b]">{rank.length} PLAYERS</div>
          </div>
          <div className="mb-1 grid grid-cols-[40px_minmax(0,1fr)_120px] gap-2 px-3 text-[11px] font-black uppercase tracking-[0.18em] text-[#ffd34d]">
            <span className="text-center">#</span>
            <span>Player</span>
            <span className="text-right">Balance</span>
          </div>
          <div className="max-h-[52vh] space-y-1.5 overflow-auto pr-1">
            {rank.map((r, i) => {
              const rowCls = r.isYou
                ? 'border-[#ffd34d] bg-gradient-to-r from-[#4e3468] to-[#251535] shadow-[0_0_14px_rgba(255,211,77,0.25)]'
                : i === 0 ? 'border-[#ffd34d]/80 bg-gradient-to-r from-[#6b4718] to-[#2e1a08]'
                : i === 1 ? 'border-[#c9d1df]/60 bg-gradient-to-r from-[#454d5e] to-[#1e2330]'
                : i === 2 ? 'border-[#c88752]/70 bg-gradient-to-r from-[#5e3828] to-[#281510]'
                : 'border-white/20 bg-[#1e1030]'
              const rankColor = i === 0 ? 'text-[#ffd34d]' : i === 1 ? 'text-[#dce4f2]' : i === 2 ? 'text-[#e2a779]' : 'text-white/70'
              return (
                <div key={r.n} className={`grid grid-cols-[40px_minmax(0,1fr)_120px] items-center gap-2 rounded-xl border px-3 py-2.5 ${rowCls}`}>
                  <div className={`grid h-9 w-9 place-items-center rounded-full border border-current/20 bg-black/30 font-['Cinzel',serif] text-sm font-black ${rankColor}`}>
                    {i === 0 ? <Crown size={16} /> : String(i + 1).padStart(2, '0')}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 truncate font-bold text-white">
                      {r.n}
                      {r.isYou && <span className="shrink-0 rounded bg-[#ffd34d]/20 px-1 text-[9px] font-black uppercase tracking-wider text-[#ffd34d]">You</span>}
                    </div>
                    <div className="mt-0.5 text-[10px] uppercase tracking-wider text-white/60">{i === 0 ? 'Table Leader' : 'Player'}</div>
                  </div>
                  <div className="text-right font-['Cinzel',serif] text-sm font-extrabold text-[#ffd34d] [text-shadow:0_0_10px_rgba(255,211,77,0.6)]">{fmt(r.b)}</div>
                </div>
              )
            })}
          </div>
        </Modal>
      )}
      {modal === 'history' && (
        <Modal title="History" onClose={close}>
          <div className="mb-4 flex items-center justify-between rounded-2xl border border-[#ffd34d]/25 bg-[#10071b]/70 px-5 py-3">
            <div>
              <div className="font-['Cinzel',serif] text-base font-bold text-[#ffe79b]">Round Archive</div>
              <div className="mt-0.5 text-xs text-white/50">Recent outcomes from this session</div>
            </div>
            <div className="rounded-full border border-[#ffd34d]/40 bg-[#2c1640] px-3 py-1 text-xs font-bold tracking-wider text-[#ffe79b]">{g.history.length} ROUNDS</div>
          </div>
          {g.history.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#ffd34d]/30 bg-[#10071b]/45 px-5 py-10 text-center">
              <div className="font-['Cinzel',serif] text-xl font-bold text-[#ffe79b]">No rounds yet</div>
              <div className="mt-2 text-sm text-white/55">Completed rounds will appear here.</div>
            </div>
          ) : (
            <>
              <div className="mb-1 grid grid-cols-[60px_minmax(0,1fr)_72px_88px_96px] gap-2 px-3 text-[11px] font-black uppercase tracking-[0.18em] text-[#ffd34d]">
                <span>Round</span>
                <span>Joker</span>
                <span className="text-center">Winner</span>
                <span className="text-right">Bet</span>
                <span className="text-right">Payout</span>
              </div>
              <div className="max-h-[52vh] space-y-1.5 overflow-auto pr-1">
                {g.history.map(h => (
                  <div
                    key={h.id}
                    className={`grid grid-cols-[60px_minmax(0,1fr)_72px_88px_96px] items-center gap-2 rounded-xl border px-3 py-2.5 ${
                      h.win > 0 ? 'border-[#4ade80]/50 bg-gradient-to-r from-[#0f3d22] to-[#1a1030]' : 'border-white/20 bg-[#1e1030]'
                    }`}
                  >
                    <div className="font-['Cinzel',serif] text-xs font-bold text-[#ffd34d]">#{h.id}</div>
                    <div className="truncate">
                      <span className="rounded border border-[#cda7f5]/60 bg-[#3d1a5a] px-1.5 py-0.5 text-[11px] font-bold text-[#e2c9ff]">{h.joker}</span>
                    </div>
                    <div className="text-center">
                      <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-black uppercase tracking-wide border ${
                        h.winner === 'Andar' ? 'bg-[#1239b5]/70 text-[#a8c8ff] border-[#6aa0ff]/70' : 'bg-[#b10f1f]/70 text-[#ffb3b3] border-[#ff8a8a]/70'
                      }`}>{h.winner}</span>
                    </div>
                    <div className="text-right text-sm font-semibold text-white/90">{fmt(h.bet)}</div>
                    <div className={`text-right text-sm font-extrabold ${
                      h.win > 0 ? 'text-[#5dff95] [text-shadow:0_0_10px_rgba(93,255,149,0.6)]' : 'text-white/45'
                    }`}>{h.win > 0 ? `+${fmt(h.win)}` : '—'}</div>
                  </div>
                ))}
              </div>
            </>
          )}
        </Modal>
      )}
      {modal === 'settings' && (
        <Modal title="Settings" onClose={close}>
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#ffd34d]/30 bg-gradient-to-r from-[#241236]/90 to-[#10071b]/90 p-4 shadow-[inset_0_1px_10px_rgba(255,255,255,0.05)]">
              <div className="flex min-w-0 items-center gap-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#ffd34d]/35 bg-[#37204a] text-[#ffe27a]">
                  {muted ? <VolumeX size={21} /> : <Volume2 size={21} />}
                </div>
                <div>
                  <div className="font-bold text-white">Sound effects</div>
                  <div className="mt-1 text-sm text-white/55">Card flips, chips and round results</div>
                </div>
              </div>
              <button
                aria-pressed={!muted}
                onClick={() => { sfx.setMuted(!muted); setMuted(!muted) }}
                className={`relative h-8 w-[58px] shrink-0 rounded-full border transition-colors ${muted ? 'border-white/20 bg-[#292332]' : 'border-[#7ef5a5]/60 bg-[#176238]'}`}
              >
                <span className={`absolute left-1 top-1 h-6 w-6 rounded-full bg-gradient-to-b from-white to-[#d6c9e8] shadow-md transition-transform ${muted ? '' : 'translate-x-[26px]'}`} />
              </button>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm">
              <span className="text-white/60">Audio status</span>
              <span className={`font-bold ${muted ? 'text-white/60' : 'text-[#8dffad]'}`}>{muted ? 'Muted' : 'Enabled'}</span>
            </div>
          </div>
        </Modal>
      )}
      {modal === 'menu' && (
        <Modal title="Menu" onClose={close}>
          <p>Andar Bahar 3D · v1.0</p>
          <p>Pick a chip, tap ANDAR or BAHAR, then Place Bet.</p>
        </Modal>
      )}
      {modal === 'add' && (
        <Modal title="Add Balance" onClose={close}>
          {[500, 1000, 5000, 10000].map(n => (
            <button key={n} className={goldBtnCls} onClick={() => { g.addBalance(n); close() }}>
              + ₹{n.toLocaleString('en-IN')}
            </button>
          ))}
        </Modal>
      )}
    </>
  )
}
