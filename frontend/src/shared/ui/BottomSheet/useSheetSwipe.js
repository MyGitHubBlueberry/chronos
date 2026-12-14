import { useRef } from 'react'
import { BOTTOM_SHEET_DRAG_STYLE, BOTTOM_SHEET_SWIPE } from './BottomSheet.constants.js'

const clearDragStyles = (sheet) => {
  sheet.style.removeProperty(BOTTOM_SHEET_DRAG_STYLE.translateProperty)
  sheet.style.removeProperty(BOTTOM_SHEET_DRAG_STYLE.transitionProperty)
}

const useSheetSwipe = ({ sheetRef, enabled, onDismiss }) => {
  const dragRef = useRef(null)

  const handlePointerDown = (event) => {
    const sheet = sheetRef.current
    const isPrimaryPress = event.isPrimary && event.button === 0

    if (!enabled || !sheet || !isPrimaryPress || event.target.closest(BOTTOM_SHEET_SWIPE.ignoredTargets)) {
      return
    }

    event.currentTarget.setPointerCapture(event.pointerId)
    dragRef.current = { startY: event.clientY, offset: 0 }
    sheet.style.transition = BOTTOM_SHEET_DRAG_STYLE.disabledTransition
  }

  const handlePointerMove = (event) => {
    const drag = dragRef.current

    if (!drag) {
      return
    }

    drag.offset = Math.max(0, event.clientY - drag.startY)
    sheetRef.current.style.translate = `0 ${drag.offset}px`
  }

  const handlePointerUp = () => {
    const drag = dragRef.current
    const sheet = sheetRef.current

    if (!drag || !sheet) {
      return
    }

    dragRef.current = null
    clearDragStyles(sheet)

    const threshold = Math.min(
      sheet.offsetHeight * BOTTOM_SHEET_SWIPE.dismissRatio,
      BOTTOM_SHEET_SWIPE.maxDismissDistance,
    )

    if (drag.offset >= threshold) {
      onDismiss?.()
    }
  }

  const handlePointerCancel = () => {
    if (!dragRef.current || !sheetRef.current) {
      return
    }

    dragRef.current = null
    clearDragStyles(sheetRef.current)
  }

  return {
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerUp,
    onPointerCancel: handlePointerCancel,
  }
}

export default useSheetSwipe
