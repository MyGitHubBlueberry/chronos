import { useEffect, useRef, useState } from 'react'
import { getSessionUser } from '../../../shared/api/index.js'
import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Dialog from '../../../shared/ui/Dialog/Dialog.jsx'
import { DIALOG_SIZES } from '../../../shared/ui/Dialog/Dialog.constants.js'
import { EVENT_DIALOG_KINDS, PEEK_SELECTORS } from '../forms/eventForm.constants.js'
import { formatGroupTimeRange } from '../format/formatGroupTimeRange.js'
import { EVENT_INVITE_CLOSED } from '../eventInvite.constants.js'
import { useTransientStatus } from '../hooks/useTransientStatus.js'
import { canInviteToEvent } from '../permissions/canInviteToEvent.js'
import { resolveEventDisplay } from '../viewModels/resolveEventDisplay.js'
import InviteDialog from '../../calendarSettings/components/InviteDialog.jsx'
import { toInviteSentMessage } from '../../calendarSettings/toInviteSentMessage.js'
import AgendaEventList from './AgendaEventList.jsx'
import { NOT_LEFT, VIEW_HEADING_SELECTOR } from './EventPeekDialog.constants.js'
import EventCard from './EventCard.jsx'
import InlineError from './InlineError.jsx'
import LeaveEventDialog from './LeaveEventDialog.jsx'
import hidden from './visuallyHidden.module.css'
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
  const { t: tInvite } = useTranslation('calendarSettings')
  const [event] = events
  const isSingle = !isGroup && Boolean(event)
  const display = isSingle ? resolveEventDisplay(event, context) : null
  const errorKey = isSingle && taskFailure?.eventKey === event.key ? taskFailure.errorKey : null
  const actionErrorKey = isSingle && openError?.key === event.key ? openError.errorKey : null
  const isOpening = (kind) => isSingle && opening?.key === event.key && opening.kind === kind
  const isBusy = isSingle && opening?.key === event.key
  const canInvite = isSingle && canInviteToEvent(context.calendar, event)
  const canLeave = isSingle && Boolean(event?.attendeeIds?.includes(getSessionUser()?._id))
  const hasActions = Boolean(display?.canEdit || display?.canDelete || canInvite || canLeave)
  const [invite, setInvite] = useState(EVENT_INVITE_CLOSED)
  const closeInviteState = (current) => ({ ...EVENT_INVITE_CLOSED, sentId: current.sentId })
  const inviteScopeKey = open && isSingle ? event.key : null
  const [isLeaveOpen, setLeaveOpen] = useState(false)
  const [left, setLeft] = useState(NOT_LEFT)
  const leftMessage = useTransientStatus(left)

  if (invite.key !== null && invite.key !== inviteScopeKey) setInvite(closeInviteState)

  const sentTo = invite.key === inviteScopeKey ? invite.sentTo : null
  const sentText = sentTo
    ? toInviteSentMessage(tInvite, { ...sentTo, eventTitle: event.title, occurrenceDay: event.start })
    : ''
  const sentMessage = useTransientStatus({ id: invite.sentId, message: sentText })
  const contentRef = useRef(null)
  const singleKey = isSingle ? event.key : null

  useEffect(() => {
    const dialog = contentRef.current?.closest(PEEK_SELECTORS.dialog)

    if (!open || !singleKey || !dialog || dialog.contains(document.activeElement)) return

    dialog.querySelector(PEEK_SELECTORS.firstButton)?.focus()
  }, [open, singleKey])

  useEffect(() => {
    if (left.id === 0 || document.activeElement !== document.body) return

    document.querySelector(VIEW_HEADING_SELECTOR)?.focus()
  }, [left.id])

  const runAction = (action) => (clickEvent) => {
    if (isBusy) {
      clickEvent.preventDefault()
      return
    }

    action(event)
  }

  const openInvite = () =>
    setInvite((current) => ({ ...current, key: event.key, session: current.session + 1, isOpen: true, sentTo: null }))

  const closeInvite = () => setInvite((current) => ({ ...current, isOpen: false }))

  const handleClose = () => {
    setInvite(closeInviteState)
    setLeaveOpen(false)
    onClose()
  }

  const handleLeft = (message) => {
    handleClose()
    setLeft((current) => ({ id: current.id + 1, message }))
  }

  const actions = hasActions ? (
    <>
      {canInvite && (
        <Button
          variant="default"
          aria-haspopup="dialog"
          aria-disabled={isBusy || undefined}
          onClick={runAction(openInvite)}
        >
          {t('peek.invite')}
        </Button>
      )}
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
      {canLeave && (
        <Button
          variant="destructive"
          aria-haspopup="dialog"
          aria-disabled={isBusy || undefined}
          onClick={runAction(() => setLeaveOpen(true))}
        >
          {t('peek.leave')}
        </Button>
      )}
    </>
  ) : null

  return (
    <>
      <div role="status" className={hidden.visuallyHidden}>
        {leftMessage && <span key={left.id}>{leftMessage}</span>}
      </div>
      <Dialog
        open={open}
        onClose={handleClose}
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
        <div role="status" className={hidden.visuallyHidden}>
          {sentMessage && <span key={invite.sentId}>{sentMessage}</span>}
        </div>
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
            {sentText && <p className={styles.status}>{sentText}</p>}
            {errorKey && <InlineError>{t('agenda.taskError', { reason: t(errorKey) })}</InlineError>}
            {actionErrorKey && (
              <InlineError>
                {t('peek.openError', { title: isolate(event.title), reason: t(actionErrorKey) })}
              </InlineError>
            )}
          </div>
        )}
      </Dialog>
      {canInvite && invite.key !== null && invite.key === inviteScopeKey && (
        <InviteDialog
          key={invite.session}
          open={open && invite.isOpen}
          calendarId={event.calendarId}
          eventId={event.id}
          eventTitle={event.title}
          isRecurring={display.isRecurring}
          occurrenceStart={event.occurrenceStart}
          occurrenceDay={event.start}
          onClose={closeInvite}
          onInvited={(sent) =>
            setInvite((current) => ({ ...current, sentTo: sent, sentId: current.sentId + 1 }))
          }
        />
      )}
      {canLeave && (
        <LeaveEventDialog
          open={isLeaveOpen}
          event={event}
          onClose={() => setLeaveOpen(false)}
          onLeft={handleLeft}
        />
      )}
    </>
  )
}

export default EventPeekDialog
