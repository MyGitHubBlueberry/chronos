import { useEffect, useRef, useState } from 'react'
import { useLocation, useMatch } from 'react-router'
import { ROUTES } from '../routes.constants.js'
import { NOTIFICATIONS_PANEL_MEDIA_QUERY, OUTSIDE_CLICK_MAX_MOVEMENT_PX } from './appLayout.constants.js'

const isEventInside = (ref, event) => ref.current !== null && event.composedPath().includes(ref.current)

const hasMoved = (start, event) =>
  start !== null && Math.hypot(event.clientX - start.x, event.clientY - start.y) > OUTSIDE_CLICK_MAX_MOVEMENT_PX

const isNodeInside = (ref, node) => ref.current?.contains(node) ?? false

const ownsFocus = (panelRef, bellRef) => {
  const active = document.activeElement

  return active === null || active === document.body || isNodeInside(panelRef, active) || isNodeInside(bellRef, active)
}

export const useNotificationsPanel = ({ mainRef }) => {
  const { pathname } = useLocation()
  const isOnNotificationsPage = useMatch(ROUTES.notifications) !== null
  const [openedAt, setOpenedAt] = useState(null)
  const bellRef = useRef(null)
  const panelRef = useRef(null)
  const pointerStartRef = useRef(null)
  const isOpen = openedAt !== null && openedAt === pathname

  if (openedAt !== null && openedAt !== pathname) setOpenedAt(null)

  const closeAndFocusMain = () => {
    setOpenedAt(null)
    mainRef.current?.focus()
  }

  const closeAndFocusBell = () => {
    setOpenedAt(null)
    bellRef.current?.focus()
  }

  const toggle = () => setOpenedAt(isOpen ? null : pathname)

  useEffect(() => {
    if (!isOpen) return undefined

    const desktopQuery = window.matchMedia(NOTIFICATIONS_PANEL_MEDIA_QUERY)

    const handlePointerDown = (event) => {
      pointerStartRef.current = { x: event.clientX, y: event.clientY }
    }

    const handleClick = (event) => {
      const moved = hasMoved(pointerStartRef.current, event)

      pointerStartRef.current = null
      if (moved || isEventInside(panelRef, event) || isEventInside(bellRef, event)) return
      setOpenedAt(null)
    }

    const handleKeyDown = (event) => {
      if (event.key !== 'Escape' || event.defaultPrevented || !ownsFocus(panelRef, bellRef)) return

      setOpenedAt(null)
      bellRef.current?.focus()
    }

    const handleMediaChange = (event) => {
      if (!event.matches) setOpenedAt(null)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('click', handleClick)
    document.addEventListener('keydown', handleKeyDown)
    desktopQuery.addEventListener('change', handleMediaChange)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('click', handleClick)
      document.removeEventListener('keydown', handleKeyDown)
      desktopQuery.removeEventListener('change', handleMediaChange)
    }
  }, [isOpen])

  return {
    isOpen,
    isAvailable: !isOnNotificationsPage,
    bellRef,
    panelRef,
    toggle,
    closeAndFocusMain,
    closeAndFocusBell,
  }
}
