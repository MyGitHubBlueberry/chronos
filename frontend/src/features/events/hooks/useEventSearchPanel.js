import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import useModalDialog from '../../../shared/ui/Dialog/useModalDialog.js'
import {
  EVENT_SEARCH_KEYS,
  EVENT_SEARCH_OUTSIDE_CLICK_MAX_MOVEMENT_PX,
  EVENT_SEARCH_RESULT_SELECTOR,
  EVENT_SEARCH_WIDE_MEDIA_QUERY,
} from '../search/eventSearch.constants.js'
import { fitPanelToViewport } from '../search/fitPanelToViewport.js'
import { isKeyComposing } from '../search/isKeyComposing.js'
import { resolveResultFocusTarget } from '../search/resolveResultFocusTarget.js'
import { syncVisualViewport } from '../search/syncVisualViewport.js'
import { useMediaQuery } from '../../../shared/hooks/useMediaQuery.js'

const resultsIn = (panel) => [...(panel?.querySelectorAll(EVENT_SEARCH_RESULT_SELECTOR) ?? [])]

const hasMoved = (start, event) =>
  start !== null && Math.hypot(event.clientX - start.x, event.clientY - start.y) > EVENT_SEARCH_OUTSIDE_CLICK_MAX_MOVEMENT_PX

export const useEventSearchPanel = ({ query, isOpen, onOpenChange, onQueryChange, onOpenEvent }) => {
  const isWide = useMediaQuery(EVENT_SEARCH_WIDE_MEDIA_QUERY)
  const [isExpanded, setIsExpanded] = useState(false)
  const rootRef = useRef(null)
  const inputRef = useRef(null)
  const triggerRef = useRef(null)
  const panelRef = useRef(null)
  const pointerStartRef = useRef(null)
  const isPopoverOpen = isWide && isOpen

  const close = () => {
    setIsExpanded(false)
    onOpenChange(false)
  }

  const { dialogRef, dialogProps } = useModalDialog({ open: !isWide && isExpanded, onClose: close, initialFocusRef: inputRef })

  const open = () => onOpenChange(true)

  const expand = () => {
    flushSync(() => {
      setIsExpanded(true)
      onOpenChange(true)
    })
    if (!dialogRef.current?.open) dialogRef.current?.showModal()
    inputRef.current?.focus()
  }

  const collapse = () => {
    flushSync(close)
    dialogRef.current?.close()
    triggerRef.current?.focus()
  }

  const closePopover = () => {
    onOpenChange(false)
    inputRef.current?.focus()
  }

  const dismiss = () => (isWide ? closePopover() : collapse())

  useEffect(() => {
    const mediaQuery = window.matchMedia(EVENT_SEARCH_WIDE_MEDIA_QUERY)
    const handleChange = () => {
      setIsExpanded(false)
      onOpenChange(false)
    }

    mediaQuery.addEventListener('change', handleChange)

    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [onOpenChange])

  useEffect(() => {
    if (!isPopoverOpen) return undefined

    const handlePointerDown = (event) => {
      pointerStartRef.current = { x: event.clientX, y: event.clientY }
    }

    const handleClick = (event) => {
      const moved = hasMoved(pointerStartRef.current, event)

      pointerStartRef.current = null
      if (moved || !rootRef.current || event.composedPath().includes(rootRef.current)) return
      onOpenChange(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('click', handleClick)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('click', handleClick)
    }
  }, [isPopoverOpen, onOpenChange])

  useLayoutEffect(() => {
    const panel = panelRef.current

    if (!isPopoverOpen || !panel) return undefined

    const fit = () => fitPanelToViewport(panel)

    fit()
    window.addEventListener('resize', fit)
    window.addEventListener('scroll', fit, { passive: true })

    return () => {
      window.removeEventListener('resize', fit)
      window.removeEventListener('scroll', fit)
    }
  }, [isPopoverOpen])

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    const viewport = window.visualViewport

    if (isWide || !isExpanded || !dialog || !viewport) return undefined

    const sync = () => syncVisualViewport(dialog)

    sync()
    viewport.addEventListener('resize', sync)
    viewport.addEventListener('scroll', sync)

    return () => {
      viewport.removeEventListener('resize', sync)
      viewport.removeEventListener('scroll', sync)
    }
  }, [isWide, isExpanded, dialogRef])

  const handleBlur = (event) => {
    if (isWide && event.relatedTarget && !rootRef.current?.contains(event.relatedTarget)) onOpenChange(false)
  }

  const handleQueryChange = (changeEvent) => {
    onQueryChange(changeEvent.target.value)
    if (!isOpen) open()
  }

  const focusFirstResult = (keyEvent) => {
    const [firstResult] = resultsIn(panelRef.current)

    if (!firstResult) return

    keyEvent.preventDefault()
    firstResult.focus()
  }

  const handleInputKeyDown = (keyEvent) => {
    if (isKeyComposing(keyEvent)) return

    if (keyEvent.key === EVENT_SEARCH_KEYS.escape) {
      keyEvent.preventDefault()
      if (!isWide) collapse()
      else if (isOpen) onOpenChange(false)
      else if (query !== '') onQueryChange('')
      return
    }

    if (keyEvent.key === EVENT_SEARCH_KEYS.enter) {
      focusFirstResult(keyEvent)
      return
    }

    if (keyEvent.key !== EVENT_SEARCH_KEYS.next) return

    if (!isOpen) {
      keyEvent.preventDefault()
      open()
      return
    }

    focusFirstResult(keyEvent)
  }

  const handlePanelKeyDown = (keyEvent) => {
    if (isKeyComposing(keyEvent)) return

    if (keyEvent.key === EVENT_SEARCH_KEYS.escape) {
      keyEvent.preventDefault()
      dismiss()
      return
    }

    const target = resolveResultFocusTarget({
      results: resultsIn(panelRef.current),
      current: document.activeElement,
      key: keyEvent.key,
      input: inputRef.current,
    })

    if (!target) return

    keyEvent.preventDefault()
    target.focus()
  }

  const selectEvent = (event) => {
    if (isWide) {
      onOpenChange(false)
      inputRef.current?.focus()
    } else {
      collapse()
    }

    onOpenEvent?.(event)
  }

  return {
    isWide,
    isOpen,
    isExpanded,
    rootRef,
    inputRef,
    triggerRef,
    panelRef,
    dialogProps,
    open,
    expand,
    collapse,
    handleBlur,
    handleQueryChange,
    handleInputKeyDown,
    handlePanelKeyDown,
    selectEvent,
  }
}
