import { useEffect, useRef, useState } from 'react'
import { FOCUS_FALLBACK_SELECTOR, ROW_ACTION_SELECTOR } from '../calendarSettingsView.constants.js'
import { neighbourIds } from './neighbourIds.js'

export const useRowFocusFallback = () => {
  const containerRef = useRef(null)
  const pendingRef = useRef([])
  const [request, setRequest] = useState(null)

  useEffect(() => {
    const container = containerRef.current

    if (!request || !container) return

    const rowTarget = request
      .map((id) => container.querySelector(ROW_ACTION_SELECTOR(id)))
      .find((element) => element instanceof HTMLElement)
    const target = rowTarget ?? container.querySelector(FOCUS_FALLBACK_SELECTOR)

    target?.focus()
  }, [request])

  const rememberFallback = (ids, id) => {
    pendingRef.current = neighbourIds(ids, id)
  }

  const restoreFocus = () => setRequest([...pendingRef.current])

  return { containerRef, rememberFallback, restoreFocus }
}
