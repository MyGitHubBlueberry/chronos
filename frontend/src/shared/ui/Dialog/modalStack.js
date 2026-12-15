import { DIALOG_COVERED_ATTRIBUTE } from './Dialog.constants.js'

const openModals = []

const syncCoveredAttribute = () => {
  openModals.forEach((dialog, index) => dialog.toggleAttribute(DIALOG_COVERED_ATTRIBUTE, index < openModals.length - 1))
}

export const registerModal = (dialog) => {
  if (!openModals.includes(dialog)) {
    openModals.push(dialog)
  }

  syncCoveredAttribute()
}

export const unregisterModal = (dialog) => {
  const index = openModals.indexOf(dialog)

  if (index !== -1) {
    openModals.splice(index, 1)
  }

  dialog.removeAttribute(DIALOG_COVERED_ATTRIBUTE)
  syncCoveredAttribute()
}
