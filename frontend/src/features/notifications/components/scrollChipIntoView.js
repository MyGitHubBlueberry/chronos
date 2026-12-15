import { REDUCED_MOTION_QUERY } from './NotificationGroupFilter.constants.js'

const toOverflowDelta = (chip, scroller) => {
  const chipRect = chip.getBoundingClientRect()
  const scrollerRect = scroller.getBoundingClientRect()
  const style = getComputedStyle(scroller)
  const visibleLeft = scrollerRect.left + scroller.clientLeft + (Number.parseFloat(style.scrollPaddingLeft) || 0)
  const visibleRight =
    scrollerRect.left + scroller.clientLeft + scroller.clientWidth - (Number.parseFloat(style.scrollPaddingRight) || 0)

  if (chipRect.left < visibleLeft) return chipRect.left - visibleLeft
  if (chipRect.right > visibleRight) return Math.min(chipRect.right - visibleRight, chipRect.left - visibleLeft)

  return 0
}

const scrollChipIntoView = (event) => {
  if (event.relatedTarget === null) return

  const chip = event.currentTarget.parentElement
  const scroller = chip.parentElement
  const delta = Math.round(toOverflowDelta(chip, scroller))

  if (delta === 0) return

  scroller.scrollTo({
    left: scroller.scrollLeft + delta,
    behavior: window.matchMedia(REDUCED_MOTION_QUERY).matches ? 'auto' : 'smooth',
  })
}

export default scrollChipIntoView
