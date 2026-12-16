import { useEffect, useRef } from 'react'
import { DIALOG_CLOSED_BY } from './Dialog.constants.js'
import { registerModal, unregisterModal } from './modalStack.js'

const useModalDialog = ({ open, onClose, dismissible = true, initialFocusRef }) => {
  const dialogRef = useRef(null)
  const backdropPressRef = useRef(false)

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) {
      return
    }

    if (open && !dialog.open) {
      dialog.showModal()
      initialFocusRef?.current?.focus()
    }

    if (!open && dialog.open) {
      dialog.close()
    }
  }, [open, initialFocusRef])

  useEffect(() => {
    const dialog = dialogRef.current

    if (!open || !dialog) {
      return undefined
    }

    registerModal(dialog)

    return () => unregisterModal(dialog)
  }, [open])

  const handleClose = (event) => {
    if (open && event.target === event.currentTarget) {
      onClose?.()
    }
  }

  const handleCancel = (event) => {
    if (!dismissible) {
      event.preventDefault()
    }
  }

  const handlePointerDown = (event) => {
    backdropPressRef.current = event.target === event.currentTarget
  }

  const handlePointerUp = (event) => {
    backdropPressRef.current = backdropPressRef.current && event.target === event.currentTarget
  }

  const handleClick = (event) => {
    const isBackdropClick = backdropPressRef.current && event.target === event.currentTarget

    backdropPressRef.current = false

    if (dismissible && isBackdropClick) {
      onClose?.()
    }
  }

  return {
    dialogRef,
    dialogProps: {
      ref: dialogRef,
      closedby: dismissible ? DIALOG_CLOSED_BY.dismissible : DIALOG_CLOSED_BY.locked,
      onClose: handleClose,
      onCancel: handleCancel,
      onPointerDown: handlePointerDown,
      onPointerUp: handlePointerUp,
      onClick: handleClick,
    },
  }
}

export default useModalDialog
