import { useEffect, useRef } from 'react'
import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Dialog from '../../../shared/ui/Dialog/Dialog.jsx'
import { DIALOG_SIZES } from '../../../shared/ui/Dialog/Dialog.constants.js'
import { EVENT_DIALOG_KINDS, PEEK_SELECTORS } from '../forms/eventForm.constants.js'
import { formatGroupTimeRange } from '../format/formatGroupTimeRange.js'
import { resolveEventDisplay } from '../viewModels/resolveEventDisplay.js'
import AgendaEventList from './AgendaEventList.jsx'
import EventCard from './EventCard.jsx'
import InlineError from './InlineError.jsx'
import styles from './EventPeekDialog.module.css'

const peekTitle = (t, { events, isGroup }) => {
  if (events.length === 0) return ''
  if (!isGroup) return <bdi>{events[0].title}</bdi>

  return t('timeline.moreLabel', { count: events.length, time: isolate(formatGroupTimeRange(events)) })
}

const EventPeekDialog = ({
  open,
  events,
  isGroup,
  context,
  isToggleLocked,
  taskFailure,
  opening,
  openError,
  onClose,
  onOpenEvent,
  onEdit,
  onDelete,
  onToggleDone,
  onPrepareToggle,
}) => {
  const { t } = useTranslation('events')
  const [event] = events
  const isSingle = !isGroup && Boolean(event)
  const display = isSingle ? resolveEventDisplay(event, context) : null
  const errorKey = isSingle && taskFailure?.eventKey === event.key ? taskFailure.errorKey : null
  const actionErrorKey = isSingle && openError?.key === event.key ? openError.errorKey : null
  const isOpening = (kind) => isSingle && opening?.key === event.key && opening.kind === kind
  const isBusy = isSingle && opening?.key === event.key
  const hasActions = Boolean(display?.canEdit || display?.canDelete)
  const contentRef = useRef(null)
  const singleKey = isSingle ? event.key : null

  useEffect(() => {
    const dialog = contentRef.current?.closest(PEEK_SELECTORS.dialog)

    if (!open || !singleKey || !dialog || dialog.contains(document.activeElement)) return

    dialog.querySelector(PEEK_SELECTORS.firstButton)?.focus()
  }, [open, singleKey])

  const runAction = (action) => (clickEvent) => {
    if (isBusy) {
      clickEvent.preventDefault()
      return
    }

    action(event)
  }

  const actions = hasActions ? (
    <>
      {display.canDelete && (
        <Button
          variant="destructive"
          aria-busy={isOpening(EVENT_DIALOG_KINDS.remove) || undefined}
          aria-disabled={isBusy || undefined}
          onClick={runAction(onDelete)}
        >
          {isOpening(EVENT_DIALOG_KINDS.remove) ? t('peek.opening') : t('peek.delete')}
        </Button>
      )}
      {display.canEdit && (
        <Button
          aria-busy={isOpening(EVENT_DIALOG_KINDS.edit) || undefined}
          aria-disabled={isBusy || undefined}
          onClick={runAction(onEdit)}
        >
          {isOpening(EVENT_DIALOG_KINDS.edit) ? t('peek.opening') : t('peek.edit')}
        </Button>
      )}
    </>
  ) : null

  return (
    <Dialog
      open={open}
      onClose={onClose}
      size={DIALOG_SIZES.sm}
      title={peekTitle(t, { events, isGroup })}
      closeLabel={t('peek.close')}
      actions={actions}
    >
      {isGroup && events.length > 0 && (
        <AgendaEventList
          events={events}
          {...context}
          isToggleLocked={isToggleLocked}
          taskFailure={taskFailure}
          onOpenEvent={onOpenEvent}
          onToggleDone={onToggleDone}
          onPrepareToggle={onPrepareToggle}
        />
      )}
      {isSingle && (
        <div ref={contentRef} className={styles.content}>
          <EventCard
            event={event}
            {...display}
            isToggleLocked={isToggleLocked}
            plain
            onToggleDone={onToggleDone}
            onPrepareToggle={onPrepareToggle}
          />
          {errorKey && <InlineError>{t('agenda.taskError', { reason: t(errorKey) })}</InlineError>}
          {actionErrorKey && (
            <InlineError>{t('peek.openError', { title: isolate(event.title), reason: t(actionErrorKey) })}</InlineError>
          )}
        </div>
      )}
    </Dialog>
  )
}

export default EventPeekDialog
