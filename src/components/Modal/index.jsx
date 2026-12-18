// Shared dialog shell: close on backdrop click and keep clicks inside the dialog open.
import { X } from 'lucide-react'

export default function Modal({ title, onClose, children }) {
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 grid place-items-center bg-[#05020b]/45 p-4 backdrop-blur-[3px]"
    >
      <div
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="game-dialog-title"
        className="relative isolate box-border w-[min(680px,calc(100vw-32px))] max-h-[calc(100%-32px)] overflow-auto rounded-[28px] border border-[#d6aa48] bg-[radial-gradient(ellipse_at_top,#3d1860_0%,#200d38_48%,#0e0520_100%)] p-6 shadow-[0_0_60px_rgba(174,100,255,0.45),0_0_24px_rgba(255,211,77,0.35),inset_0_2px_18px_rgba(255,255,255,0.1)]"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#fff0a8] to-transparent" />
        <div className="relative z-10 mb-5 flex items-center justify-between border-b border-[#ffd34d]/25 pb-4">
          <div>
            <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.3em] text-[#caa8ef]">Andar Bahar · Premium Table</div>
            <h2 id="game-dialog-title" className="gold-text m-0 font-['Cinzel',serif] text-[clamp(24px,3vw,34px)] font-black tracking-[0.04em] [filter:drop-shadow(0_2px_4px_rgba(0,0,0,0.8))]">{title}</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="grid h-10 w-10 place-items-center rounded-full border border-[#ffd34d]/60 bg-[#160923] transition-colors hover:bg-[#3b1a59]"
          >
            <X size={22} color="#ffd34d" />
          </button>
        </div>
        <div className="relative z-10 text-base">{children}</div>
      </div>
    </div>
  )
}
