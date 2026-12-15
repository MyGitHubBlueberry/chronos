import { useEffect, useRef } from 'react'

const hasLostFocus = () => !document.activeElement || document.activeElement === document.body

const focusFirst = (ids, options) =>
  ids
    .filter(Boolean)
    .map((id) => document.getElementById(id))
    .find(Boolean)
    ?.focus(options)

export const usePendingFocus = (trigger) => {
  const pendingRef = useRef(null)

  useEffect(() => {
    const pending = pendingRef.current

    if (!pending || pending.trigger === trigger) return

    pendingRef.current = null

    if (hasLostFocus()) focusFirst(pending.ids, pending.options)
  }, [trigger])

  return (ids, options) => {
    pendingRef.current = { ids, options, trigger }
  }
}
