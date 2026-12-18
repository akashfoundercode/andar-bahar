// HUD (heads-up display): logo, player balance, round info, menus, and side player seats styled with Tailwind CSS.
import { useState } from 'react'
import { ArrowLeft, Plus, Trophy, History, Settings } from 'lucide-react'
import { PLAYERS } from '../../../constants/gameConstants'
import { fmt } from '../../../utils/currencyFormatter'
import meBg from '../../../assets/images/me.png'
import logoImg from '../../../assets/images/logo.png'

const gold = '#ffd34d'
const isIPhone = /iPhone|iPod/.test(navigator.userAgent)
const isAndroid = /Android/i.test(navigator.userAgent)
const smallScreenVisibility = isIPhone || isAndroid ? '' : 'max-[900px]:hidden'

export function Logo() {
  return (
    <div className={`${smallScreenVisibility} absolute left-1/2 ${isAndroid ? 'top-[-4px]' : 'top-[clamp(2px,0.5vh,8px)]'} -translate-x-1/2 ${isIPhone ? 'w-[clamp(280px,34vw,520px)] h-[clamp(80px,10.5vw,150px)]' : 'w-[clamp(220px,28vw,440px)] h-[clamp(64px,8.8vw,128px)]'} flex items-center justify-center pointer-events-none`}>
      <svg width="0" height="0" className="absolute">
        <defs>
          <filter id="remove-logo-haze">
            <feComponentTransfer>
              <feFuncA type="linear" slope="5" intercept="-1" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

      <img
        src={logoImg}
        alt="Andar Bahar Logo"
        className="w-full h-full object-contain [filter:url(#remove-logo-haze)]"
      />
    </div>
  )
}

const Avatar = ({ src, sizeClass, online }) => (
  <div className={`relative shrink-0 ${sizeClass}`}>
    <img
      src={src}
      alt=""
      className="w-full h-full rounded-full border-[3px] border-[#e6b94a] object-cover shadow-[0_0_12px_rgba(255,200,60,0.6)]"
    />
    {online && (
      <div className="absolute right-[1px] top-[3px] w-[20%] h-[20%] min-w-[10px] min-h-[10px] rounded-full bg-[#22e05a] border-2 border-white" />
    )}
  </div>
)

export function TopLeft({ g, open }) {
  return (
    <div className="relative min-w-0">
      {/* Back button */}
      <button
        onClick={() => window.history.back()}
        aria-label="Back"
        className={`relative ${isIPhone ? 'w-[clamp(54px,5.6vw,76px)] h-[clamp(54px,5.6vw,76px)] top-[24px]' : isAndroid ? 'w-[clamp(36px,3.8vw,56px)] h-[clamp(36px,3.8vw,56px)]' : 'w-[clamp(36px,3.8vw,56px)] h-[clamp(36px,3.8vw,56px)] top-[24px]'} rounded-full bg-gradient-to-b from-[#8b3df0] to-[#3a0f80] border-[3px] border-[#e6b94a] grid place-items-center`}
      >
        <ArrowLeft size={isIPhone ? 32 : 22} color={gold} />
      </button>

      {/* Profile pill */}
      <div
        className={`absolute ${isIPhone ? 'left-[clamp(72px,7.5vw,100px)] w-[clamp(340px,38vw,500px)] h-[clamp(110px,11vw,150px)] pl-[clamp(14px,1.5vw,22px)] pr-[clamp(18px,2vw,30px)] gap-[clamp(14px,1.5vw,22px)]' : isAndroid ? 'left-[clamp(44px,4.6vw,68px)] w-[clamp(210px,24vw,350px)] h-[clamp(78px,9vw,124px)] pl-[clamp(8px,0.9vw,14px)] pr-[clamp(10px,1.2vw,18px)] gap-[clamp(8px,0.9vw,12px)]' : 'left-[clamp(44px,4.6vw,68px)] w-[clamp(210px,24vw,350px)] h-[clamp(58px,7vw,100px)] pl-[clamp(8px,0.9vw,14px)] pr-[clamp(10px,1.2vw,18px)] gap-[clamp(8px,0.9vw,12px)]'} top-0 flex items-center bg-[length:100%_100%] bg-no-repeat bg-center`}
        style={{ backgroundImage: `url(${meBg})` }}
      >
        <Avatar
          src="/assets/me.jpg"
          sizeClass={isIPhone ? 'w-[clamp(96px,9vw,126px)] h-[clamp(96px,9vw,126px)]' : 'w-[clamp(40px,4.4vw,66px)] h-[clamp(40px,4.4vw,66px)]'}
        />

        <div className="flex-1 min-w-0 leading-[1.2]">
          <div className={`font-semibold ${isIPhone ? 'text-[clamp(24px,2.8vw,36px)]' : 'text-[clamp(13px,1.35vw,20px)]'} whitespace-nowrap overflow-hidden text-ellipsis`}>
            Akash Rai
          </div>
          <div className={`font-bold ${isIPhone ? 'text-[clamp(22px,2.6vw,34px)]' : 'text-[clamp(13px,1.45vw,21px)]'} whitespace-nowrap`}>
            <span className="font-['Cinzel',serif] font-extrabold text-[#fff1a8] [text-shadow:0_1px_0_#87520d,0_2px_5px_rgba(0,0,0,0.9)]">{fmt(g.balance)}</span>
          </div>
        </div>

        <button
          onClick={() => open('add')}
          aria-label="Add balance"
          className={`shrink-0 ${isIPhone ? 'w-[clamp(54px,5.4vw,72px)] h-[clamp(54px,5.4vw,72px)]' : 'w-[clamp(28px,2.8vw,42px)] h-[clamp(28px,2.8vw,42px)]'} rounded-full bg-[radial-gradient(#4ade80,#15803d)] border-2 border-white grid place-items-center`}
        >
          <Plus size={isIPhone ? 30 : 20} strokeWidth={4} />
        </button>
      </div>

    </div>
  )
}

function TopGoldenBtn({ label, I, onClick }) {
  const [pressed, setPressed] = useState(false)
  return (
    <div     className={`${isIPhone ? 'p-[6px]' : 'p-[3px]'} rounded-[clamp(10px,1.1vw,15px)] bg-gradient-to-b from-[#241302] to-[#3d2105] border-2 border-[#ffd34d] shadow-[inset_0_2px_5px_rgba(0,0,0,0.85),0_4px_10px_rgba(0,0,0,0.55)]`}>
      <button
        onClick={onClick}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        className={`${isIPhone ? 'w-[clamp(88px,8.5vw,124px)] h-[clamp(82px,8vw,112px)]' : 'w-[clamp(42px,4.6vw,70px)] h-[clamp(38px,4vw,60px)]'} rounded-[clamp(7px,0.85vw,11px)] border-2 border-[#fff6c2] bg-gradient-to-b from-[#fff1a8] via-[#f5c342] via-40% to-[#9e5d06] transition-all duration-100 flex flex-col items-center justify-center gap-[1px] font-extrabold ${isIPhone ? 'text-[clamp(14px,1.45vw,20px)]' : 'text-[clamp(8px,0.82vw,12px)]'} text-[#2a1500] [text-shadow:0_1px_0_rgba(255,255,255,0.45)] px-[3px] py-[2px] ${
          pressed
            ? 'translate-y-[2px] shadow-[0_1px_0_#663a04,inset_0_2px_4px_rgba(0,0,0,0.35)]'
            : 'translate-y-0 shadow-[0_3px_0_#663a04,0_0_10px_rgba(255,211,77,0.35),inset_0_2px_3px_rgba(255,255,255,0.65)]'
        }`}
      >
        <I size={isIPhone ? 32 : 17} color="#2a1500" strokeWidth={2.3} />
        <span>{label}</span>
      </button>
    </div>
  )
}

export function TopRight({ g, open }) {
  const btns = [
    ['Ranking', Trophy, 'ranking'],
    ['History', History, 'history'],
    ['Settings', Settings, 'settings'],
  ]
  return (
    <div className="relative min-w-0">
      <div className={`flex items-center ${isIPhone ? 'translate-x-[-10px] gap-[clamp(12px,1.4vw,20px)]' : 'gap-[clamp(4px,0.6vw,10px)]'}`}>
        {btns.map(([l, I, k]) => (
          <TopGoldenBtn key={k} label={l} I={I} onClick={() => open(k)} />
        ))}
      </div>

      <div className={`glass absolute ${isAndroid ? 'right-[clamp(6px,1vw,12px)]' : 'right-0'} ${isIPhone ? 'top-[clamp(112px,11vw,150px)] py-[clamp(8px,0.9vw,13px)] px-[clamp(14px,1.8vw,26px)] text-[clamp(13px,1.25vw,18px)]' : isAndroid ? 'top-[clamp(44px,4.8vw,68px)] py-[clamp(3px,0.35vw,5px)] px-[clamp(7px,0.8vw,12px)] text-[clamp(9px,0.9vw,13px)]' : 'top-[clamp(50px,5.2vw,78px)] py-[clamp(4px,0.5vw,8px)] px-[clamp(10px,1.2vw,18px)] text-[clamp(11px,1.1vw,16px)]'} text-center font-bold whitespace-nowrap`}>
        Last 5 Rounds
        <div className={`flex justify-center mt-1 ${isIPhone ? 'gap-[clamp(6px,0.7vw,10px)]' : isAndroid ? 'gap-[clamp(3px,0.35vw,6px)]' : 'gap-[clamp(4px,0.5vw,8px)]'}`}>
          {g.last5.map((r, i) => (
            <div
              key={i}
              className={`${isIPhone ? 'w-[clamp(30px,3vw,42px)] h-[clamp(30px,3vw,42px)] text-[clamp(16px,1.5vw,22px)]' : isAndroid ? 'w-[clamp(18px,1.7vw,24px)] h-[clamp(18px,1.7vw,24px)] text-[clamp(10px,0.95vw,14px)]' : 'w-[clamp(22px,2vw,30px)] h-[clamp(22px,2vw,30px)] text-[clamp(12px,1.1vw,17px)]'} rounded-full border-2 border-white grid place-items-center leading-none ${
                r === 'A'
                  ? 'bg-[radial-gradient(circle_at_35%_30%,#6aa0ff,#1239b5)]'
                  : 'bg-[radial-gradient(circle_at_35%_30%,#ff6b6b,#b10f1f)]'
              }`}
            >
              {r}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Players({ side }) {
  const list = side === 'left' ? PLAYERS.slice(0, 3) : PLAYERS.slice(3, 6)
  return (
    <div className={`${smallScreenVisibility} ${isIPhone || isAndroid ? '' : '[@media(max-height:540px)]:hidden'} flex flex-col justify-center ${isAndroid ? 'gap-[clamp(2px,0.6vh,8px)]' : isIPhone ? 'gap-[clamp(10px,1.3vh,20px)]' : 'gap-[clamp(6px,1vh,16px)]'} shrink-0 z-15 ${isAndroid ? 'pt-1' : 'pt-4'}`}>
      {list.map(p => (
        <div key={p.id} className={`${isIPhone ? 'w-[clamp(116px,9vw,146px)]' : 'w-[clamp(74px,6.2vw,104px)]'} text-center`}>
          <div className="flex justify-center">
            <Avatar
              src={`/assets/${p.id}.jpg`}
              sizeClass={isIPhone ? 'w-[clamp(78px,6.4vw,108px)] h-[clamp(78px,6.4vw,108px)]' : 'w-[clamp(48px,4.4vw,76px)] h-[clamp(48px,4.4vw,76px)]'}
              online
            />
          </div>
          <div className={`glass -mt-[12px] relative rounded-[16px] ${isIPhone ? 'py-[5px] px-2 text-[clamp(14px,1.15vw,18px)]' : 'py-[2px] px-1 text-[clamp(10px,0.9vw,14px)]'} font-semibold leading-tight`}>
            <div className="whitespace-nowrap overflow-hidden text-ellipsis">{p.name}</div>
            <div className={`font-['Cinzel',serif] font-bold text-[#ffe486] [text-shadow:0_1px_0_#87520d,0_2px_4px_rgba(0,0,0,0.9)] ${isIPhone ? 'text-[clamp(12px,1vw,16px)]' : 'text-[clamp(9px,0.85vw,13px)]'}`}>₹{p.bal.toLocaleString('en-IN')}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
