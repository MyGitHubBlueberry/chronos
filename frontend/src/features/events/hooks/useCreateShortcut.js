import { useEffect, useEffectEvent } from 'react'
import { LATIN_LETTER_PATTERN, MODAL_DIALOG_SELECTOR, TEXT_ENTRY_SELECTOR } from '../../../shared/keyboard/keys.constants.js'
import { CREATE_SHORTCUT } from '../calendarView.constants.js'

const isTextEntryTarget = (target) =>
  target instanceof Element && (target.isContentEditable || target.closest(TEXT_ENTRY_SELECTOR) !== null)

const hasModifier = (event) => event.ctrlKey || event.metaKey || event.altKey || event.shiftKey

const isCreateKey = (event) =>
  LATIN_LETTER_PATTERN.test(event.key)
    ? event.key.toLowerCase() === CREATE_SHORTCUT.key
    : event.code === CREATE_SHORTCUT.code

const isCreateShortcut = (event) =>
  isCreateKey(event) &&
  !hasModifier(event) &&
  !event.repeat &&
  !event.isComposing &&
  !event.defaultPrevented &&
  !isTextEntryTarget(event.target) &&
  document.querySelector(MODAL_DIALOG_SELECTOR) === null

export const useCreateShortcut = ({ enabled, onCreate }) => {
  const handleKeyDown = useEffectEvent((event) => {
    if (!isCreateShortcut(event)) return

    event.preventDefault()
    onCreate()
  })

  useEffect(() => {
    if (!enabled) return undefined

    document.addEventListener('keydown', handleKeyDown)

    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [enabled])
}
