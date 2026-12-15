import { useEffect, useRef, useState } from 'react'

const findVisible = (selector) =>
  [...document.querySelectorAll(selector)].find((element) => element.checkVisibility?.() ?? element.offsetParent !== null)

export const useEventFocus = ({ dayKey, isSettled, trigger }) => {
  const pendingRef = useRef(null)
  const [request, setRequest] = useState(0)

  useEffect(() => {
    const pending = pendingRef.current

    if (!pending || pending.dayKey !== dayKey || (pending.awaitsChange && pending.trigger === trigger)) return

    const target = pending.selectors.map(findVisible).find(Boolean)

    if (target) {
      pendingRef.current = null
      target.focus()
      return
    }

    if (!isSettled) return

    pendingRef.current = null
    pending.fallback()?.focus()
  }, [dayKey, isSettled, trigger, request])

  return ({ selectors, fallback, dayKey: targetDayKey = dayKey, awaitsChange = false }) => {
    pendingRef.current = { selectors: selectors.filter(Boolean), fallback, dayKey: targetDayKey, awaitsChange, trigger }
    setRequest((current) => current + 1)
  }
}
