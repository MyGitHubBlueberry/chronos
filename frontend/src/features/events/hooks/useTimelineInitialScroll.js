import { useLayoutEffect, useRef, useState } from 'react'
import { REDUCED_MOTION_QUERY } from '../calendarView.constants.js'
import { MINUTES_PER_DAY } from '../dates/dates.constants.js'

const scrollBehavior = () => (window.matchMedia(REDUCED_MOTION_QUERY).matches ? 'auto' : 'smooth')

export const useTimelineInitialScroll = ({ minutes, shouldReveal, onRevealed }) => {
  const scrollerRef = useRef(null)
  const canvasRef = useRef(null)
  const [initial] = useState(() => ({ minutes, shouldReveal, onRevealed }))

  useLayoutEffect(() => {
    const scroller = scrollerRef.current
    const canvas = canvasRef.current
    if (!scroller || !canvas) return

    const paddingTop = parseFloat(getComputedStyle(scroller).paddingBlockStart) || 0
    scroller.scrollTop = canvas.offsetTop - paddingTop + (initial.minutes / MINUTES_PER_DAY) * canvas.offsetHeight

    if (initial.shouldReveal) {
      scroller.scrollIntoView({ block: 'nearest', behavior: scrollBehavior() })
      initial.onRevealed?.()
    }
  }, [initial])

  return { scrollerRef, canvasRef }
}
