// Shared game shell: full-viewport slightly blurred background image with crisp Tailwind-styled UI layers.
import { useEffect, useState } from 'react'
import { Smartphone, RotateCw } from 'lucide-react'
import backgroundImage from '../assets/images/bg.png'

const DESIGN_WIDTH = 1536
const DESIGN_HEIGHT = 864

export default function GameLayout({ children }) {
  const [viewport, setViewport] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }))
  const [isIPhone] = useState(() => /iPhone|iPod/.test(window.navigator.userAgent))
  const [isAndroid] = useState(() => /Android/i.test(window.navigator.userAgent))
  const [isFullscreen, setIsFullscreen] = useState(() => Boolean(document.fullscreenElement))
  const [orientationHelp, setOrientationHelp] = useState('')

  useEffect(() => {
    const updateViewport = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight })
    }
    const updateFullscreen = () => setIsFullscreen(Boolean(document.fullscreenElement))
    window.addEventListener('resize', updateViewport)
    window.addEventListener('orientationchange', updateViewport)
    document.addEventListener('fullscreenchange', updateFullscreen)
    return () => {
      window.removeEventListener('resize', updateViewport)
      window.removeEventListener('orientationchange', updateViewport)
      document.removeEventListener('fullscreenchange', updateFullscreen)
    }
  }, [])

  const scale = isIPhone
    ? Math.min(1, viewport.width / DESIGN_WIDTH, viewport.height / DESIGN_HEIGHT)
    : 1
  const stageWidth = viewport.width / scale
  const stageHeight = viewport.height / scale
  const isPortrait = viewport.height > viewport.width
  const showMobilePrompt = (isIPhone && isPortrait) || (isAndroid && (!isFullscreen || isPortrait))

  const requestLandscapeFullscreen = async () => {
    const root = document.documentElement
    if (!root.requestFullscreen) {
      setOrientationHelp('Safari me fullscreen available nahi hai. Phone ko landscape me rotate karein.')
      return
    }

    try {
      await root.requestFullscreen()
      if (window.screen.orientation?.lock) {
        await window.screen.orientation.lock('landscape')
      } else {
        setOrientationHelp('Phone ko landscape me rotate karein; game screen me fit ho jayega.')
      }
    } catch (error) {
      console.warn('Unable to enter landscape fullscreen:', error)
      setOrientationHelp('Phone ko landscape me rotate karein; game screen me fit ho jayega.')
    }
  }

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#070312]">
      <div
        className="absolute left-1/2 top-1/2 flex flex-col justify-between overflow-hidden"
        style={{
          width: stageWidth,
          height: stageHeight,
          transform: `translate(-50%, -50%) scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 scale-[1.01] bg-cover bg-center bg-no-repeat blur-[1.5px]"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
        {children}
      </div>
      {showMobilePrompt && (
        <div
          role="status"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-[#070312] px-8 text-center text-white"
        >
          <div className="relative">
            <Smartphone size={58} strokeWidth={1.5} className="rotate-90 text-[#ffd34d]" />
            <RotateCw size={24} className="absolute -right-5 -top-3 text-white" />
          </div>
          <div>
            <p className="text-xl font-bold text-[#ffd34d]">
              {isAndroid && !isPortrait ? 'Enter fullscreen to play' : 'Please rotate your phone'}
            </p>
            <p className="mt-2 text-sm text-white/80">
              {isAndroid && !isPortrait
                ? 'Tap below to open the game fullscreen.'
                : 'Game khelne ke liye phone ko landscape me karein.'}
            </p>
            <button
              onClick={requestLandscapeFullscreen}
              className="mt-5 rounded-xl border-2 border-[#ffd34d] bg-gradient-to-b from-[#fff1a8] to-[#c68a1a] px-5 py-2 font-bold text-[#2a1500]"
            >
              {isAndroid ? 'Start fullscreen' : 'Try fullscreen'}
            </button>
            {orientationHelp && <p className="mt-3 max-w-xs text-xs text-white/70">{orientationHelp}</p>}
          </div>
        </div>
      )}
    </div>
  )
}
