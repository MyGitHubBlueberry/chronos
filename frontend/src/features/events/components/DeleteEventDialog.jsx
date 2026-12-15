import { useRef, useState } from 'react'
import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Dialog from '../../../shared/ui/Dialog/Dialog.jsx'
import { DIALOG_SIZES } from '../../../shared/ui/Dialog/Dialog.constants.js'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import { RECURRENCE_SCOPE_LABEL_KEYS, RECURRENCE_SCOPES } from '../events.constants.js'
import { dateFormatters } from '../format/dateFormatters.js'
import { DELETE_CONFIRM_KEYS, DELETE_SCOPE_HINT_KEYS, EVENT_SCOPE_OPTIONS } from '../forms/eventForm.constants.js'
import { useDeleteEvent } from '../mutations/useDeleteEvent.js'
import { toEventErrorKey } from '../toEventErrorKey.js'
import EventScopeField from './EventScopeField.jsx'

const DeleteEventDialog = ({ open, event, isRecurring, calendarId, onClose, onDeleted }) => {
  const { t } = useTranslation('events')
  const cancelRef = useRef(null)
  const deleteEvent = useDeleteEvent()
  const [scope, setScope] = useState(RECURRENCE_SCOPES.this)
  const [errorKey, setErrorKey] = useState(null)
  const isPending = deleteEvent.isPending
  const date = dateFormatters.dayFull.format(event.start)
  const confirmLabel = isRecurring ? t(DELETE_CONFIRM_KEYS[scope]) : t('delete.confirm')

  const handleConfirm = async () => {
    if (isPending) return

    setErrorKey(null)

    try {
      await deleteEvent.mutateAsync({
        calendarId,
        eventId: event.id,
        scope: isRecurring ? scope : undefined,
        occurrenceStart: isRecurring && scope !== RECURRENCE_SCOPES.all ? event.occurrenceStart : undefined,
      })
      onDeleted(event, isRecurring ? scope : null)
    } catch (error) {
      setErrorKey(toEventErrorKey(error))
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      size={DIALOG_SIZES.sm}
      title={t('delete.title', { title: isolate(event.title) })}
      description={isRecurring ? t('delete.recurringText') : t('delete.text')}
      closeLabel={t('delete.close')}
      dismissible={!isPending}
      initialFocusRef={cancelRef}
      actions={
        <>
          <Button ref={cancelRef} variant="default" disabled={isPending} onClick={onClose}>
            {t('delete.cancel')}
          </Button>
          <Button variant="destructive" aria-busy={isPending || undefined} onClick={handleConfirm}>
            {isPending ? t('delete.deleting') : confirmLabel}
          </Button>
        </>
      }
    >
      {(isRecurring || errorKey) && (
        <>
          {isRecurring && (
            <EventScopeField
              legend={t('delete.scopeLegend')}
              options={EVENT_SCOPE_OPTIONS.map((option) => ({
                value: option,
                label: t(RECURRENCE_SCOPE_LABEL_KEYS[option]),
                hint: t(DELETE_SCOPE_HINT_KEYS[option], { date }),
              }))}
              value={scope}
              disabled={isPending}
              onChange={setScope}
            />
          )}
          <FormError>{errorKey && t(errorKey)}</FormError>
        </>
      )}
    </Dialog>
  )
}

export default DeleteEventDialog
