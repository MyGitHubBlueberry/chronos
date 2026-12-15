import { useRef, useState } from 'react'
import { isolate, stripIsolates } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Input from '../../../shared/ui/Input/Input.jsx'
import { FIELD_ERROR_KEYS } from '../calendarSettingsView.constants.js'
import ConfirmDialog from './ConfirmDialog.jsx'

const DeleteCalendarDialog = ({ open, calendarTitle, isPending, error, onClose, onConfirm }) => {
  const { t } = useTranslation('calendarSettings')
  const inputRef = useRef(null)
  const [typed, setTyped] = useState('')
  const [isMismatch, setMismatch] = useState(false)
  const matches = stripIsolates(typed).trim() === calendarTitle.trim()

  const confirm = () => {
    if (isPending) return

    if (!matches) {
      setMismatch(true)
      inputRef.current?.focus()
      return
    }

    onConfirm()
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    confirm()
  }

  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      onConfirm={confirm}
      title={t('deleteDialog.title', { title: isolate(calendarTitle) })}
      description={t('deleteDialog.description')}
      confirmLabel={t('deleteDialog.confirm')}
      pendingLabel={t('deleteDialog.pending')}
      isPending={isPending}
      confirmDisabled={!matches}
      error={error}
      initialFocusRef={inputRef}
    >
      <form noValidate onSubmit={handleSubmit}>
        <Input
          ref={inputRef}
          label={t('deleteDialog.confirmLabel', { title: isolate(calendarTitle) })}
          value={typed}
          onChange={(event) => {
            setTyped(event.target.value)
            setMismatch(false)
          }}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          readOnly={isPending}
          error={isMismatch ? t(FIELD_ERROR_KEYS.confirmMismatch) : undefined}
        />
      </form>
    </ConfirmDialog>
  )
}

export default DeleteCalendarDialog
