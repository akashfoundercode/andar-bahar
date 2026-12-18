import { useState, useEffect } from 'react'

/**
 * Tracks a container element's size via ResizeObserver and returns
 * a uniform scale factor so a fixed-aspect stage fits cleanly inside it
 * without stretching or distortion.
 */
export default function useScale(ref, targetWidth, targetHeight) {
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const el = ref?.current
    if (!el) return

    const update = () => {
      const { clientWidth, clientHeight } = el
      if (!clientWidth || !clientHeight) return
      const next = Math.min(clientWidth / targetWidth, clientHeight / targetHeight)
      setScale(next)
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    window.addEventListener('resize', update)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [ref, targetWidth, targetHeight])

  return scale
}
