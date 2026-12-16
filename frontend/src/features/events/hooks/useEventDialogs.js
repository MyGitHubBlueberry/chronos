import { useRef, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { isolate } from '../../../shared/i18n/isolate.js'
import { EVENT_OPENER_ATTRIBUTE, TIMELINE_CLOSED_PEEK } from '../calendarView.constants.js'
import { EVENT_KEY_ATTRIBUTE } from '../forms/eventForm.constants.js'
import { toDayKey } from '../dates/toDayKey.js'
import { RECURRENCE_SCOPES } from '../events.constants.js'
import { dateFormatters } from '../format/dateFormatters.js'
import { createEventFormValues } from '../forms/createEventFormValues.js'
import {
  CLOSED_EVENT_DIALOG,
  DELETED_STATUS_KEYS,
  EVENT_DIALOG_KINDS,
  EVENT_STATUS_KEYS,
  FILTER_NOTICE_ACTION_SELECTOR,
  FILTER_NOTICE_KEYS,
} from '../forms/eventForm.constants.js'
import { toEventFormValues } from '../forms/toEventFormValues.js'
import { calendarDetailQueryOptions } from '../queries/calendarDetailQueryOptions.js'
import { recurrenceLookupOptions } from '../recurrence/recurrenceLookupOptions.js'
import { warmRecurrenceLookup } from '../recurrence/warmRecurrenceLookup.js'
import { toEventErrorKey } from '../toEventErrorKey.js'
import { eventIdSelector, eventKeySelector, eventOpenerSelector } from './eventSelectors.js'
import { useEventFocus } from './useEventFocus.js'

const neighbourOf = (events, event) => {
  const index = events.findIndex((item) => item.key === event.key)

  return events[index + 1] ?? events[index - 1] ?? null
}

const filterNoticeKey = (kind, category) => {
  if (kind !== EVENT_DIALOG_KINDS.create) return FILTER_NOTICE_KEYS.saved

  return category ? FILTER_NOTICE_KEYS.createdInCategory : FILTER_NOTICE_KEYS.created
}

export const useEventDialogs = ({
  calendarId,
  dayEvents,
  day,
  today,
  filter,
  categoriesById,
  isSettled,
  trigger,
  selectDay,
  clearFilters,
  t,
  focusHeading,
  focusEntry,
}) => {
  const queryClient = useQueryClient()
  const dayKey = toDayKey(day)
  const requestFocus = useEventFocus({ dayKey, isSettled, trigger })
  const openTokenRef = useRef(0)
  const openerRef = useRef(null)
  const [peek, setPeek] = useState(TIMELINE_CLOSED_PEEK)
  const [opening, setOpening] = useState(null)
  const [openError, setOpenError] = useState(null)
  const [form, setForm] = useState(CLOSED_EVENT_DIALOG)
  const [removal, setRemoval] = useState(CLOSED_EVENT_DIALOG)
  const [status, setStatus] = useState({ id: 0, message: '' })
  const [notice, setNotice] = useState(null)
  const [pendingPeek, setPendingPeek] = useState(null)
  const peekEvents = peek.keys.map((key) => dayEvents.find((event) => event.key === key)).filter(Boolean)

  if (peek.keys.length > 0 && peekEvents.length === 0) {
    setPeek(TIMELINE_CLOSED_PEEK)
  }

  const isUnfiltered = !filter.categoryId && !filter.type

  if (pendingPeek && pendingPeek.calendarId !== calendarId) {
    setPendingPeek(null)
  } else if (pendingPeek && pendingPeek.dayKey === dayKey && (isUnfiltered || !pendingPeek.withoutFilters)) {
    const isShown = dayEvents.some((event) => event.key === pendingPeek.key)

    if (isShown || isSettled) setPendingPeek(null)
    if (isShown) setPeek({ keys: [pendingPeek.key], isGroup: false, isOpen: true })
  }

  const isHiddenByFilter = ({ type, categoryId }) =>
    Boolean((filter.categoryId && categoryId !== filter.categoryId) || (filter.type && type !== filter.type))

  if (notice && !isHiddenByFilter(notice)) {
    setNotice(null)
  }

  const announce = (message) => setStatus((current) => ({ id: current.id + 1, message }))

  const notifyReminderFailure = (count) => announce(t('reminders.staged.someFailed', { count }))

  const cancelOpening = () => {
    openTokenRef.current += 1
    setOpening(null)
  }

  const focusEvent = (event, fallback = focusHeading) =>
    requestFocus({
      selectors: [eventOpenerSelector(event.key), eventKeySelector(event.key), eventIdSelector(event.id)],
      fallback,
    })

  const markOpener = (element) => {
    openerRef.current?.removeAttribute(EVENT_OPENER_ATTRIBUTE)
    openerRef.current = element?.hasAttribute?.(EVENT_KEY_ATTRIBUTE) ? element : null
    openerRef.current?.setAttribute(EVENT_OPENER_ATTRIBUTE, '')
  }

  const openPeek = (keys, isGroup) => {
    markOpener(document.activeElement)
    cancelOpening()
    setOpenError(null)
    setPeek({ keys, isGroup, isOpen: true })

    if (!isGroup) {
      dayEvents
        .filter((event) => keys.includes(event.key))
        .forEach((event) => warmRecurrenceLookup(queryClient, calendarId, event))
    }
  }

  const closePeek = () => {
    cancelOpening()
    setOpenError(null)
    setPeek((current) => ({ ...current, isOpen: false }))
  }

  const openCreate = (targetDay, time = null) => {
    setNotice(null)
    setForm((current) => ({
      session: current.session + 1,
      open: true,
      kind: EVENT_DIALOG_KINDS.create,
      initialValues: createEventFormValues({
        day: targetDay,
        now: today,
        categoryId: filter.categoryId,
        time,
      }),
      event: null,
      isRecurring: false,
      recurrence: null,
    }))
  }

  const openForEvent = async (kind, event) => {
    if (opening) return

    openTokenRef.current += 1

    const token = openTokenRef.current

    setOpening({ key: event.key, kind })
    setOpenError(null)
    announce(t('peek.loadingStatus', { title: isolate(event.title) }))

    try {
      const detail = await queryClient.fetchQuery(recurrenceLookupOptions(calendarId, event.id))
      const calendarTimeZone =
        kind === EVENT_DIALOG_KINDS.edit && detail.recurrence
          ? (await queryClient.ensureQueryData(calendarDetailQueryOptions(calendarId)).catch(() => null))?.timeZone
          : undefined

      if (token !== openTokenRef.current) return

      setOpening(null)
      setPeek(TIMELINE_CLOSED_PEEK)
      setNotice(null)

      if (kind === EVENT_DIALOG_KINDS.edit) {
        const scopeDefaults = detail.isRecurring ? { scope: RECURRENCE_SCOPES.this } : {}

        setForm((current) => ({
          session: current.session + 1,
          open: true,
          kind,
          initialValues: toEventFormValues(event, { recurrence: detail.recurrence, calendarTimeZone, ...scopeDefaults }),
          event,
          isRecurring: detail.isRecurring,
          recurrence: detail.recurrence,
        }))
      } else {
        setRemoval((current) => ({ session: current.session + 1, open: true, event, isRecurring: detail.isRecurring }))
      }
    } catch (error) {
      if (token !== openTokenRef.current) return

      setOpening(null)
      setOpenError({ key: event.key, errorKey: toEventErrorKey(error) })
    }
  }

  const closeForm = () => {
    setForm((current) => ({ ...current, open: false }))

    if (form.event) focusEvent(form.event)
  }

  const closeRemoval = () => {
    setRemoval((current) => ({ ...current, open: false }))

    if (removal.event) focusEvent(removal.event)
  }

  const showEvent = (event) => {
    const targetDayKey = toDayKey(event.start)
    const isHidden = isHiddenByFilter(event)

    cancelOpening()
    setOpenError(null)
    setNotice(null)
    setPendingPeek({ calendarId, key: event.key, dayKey: targetDayKey, withoutFilters: isHidden })
    warmRecurrenceLookup(queryClient, calendarId, event)

    if (targetDayKey !== dayKey || isHidden) selectDay(event.start, { withoutFilters: isHidden })
  }

  const focusArrival = ({ eventId, dayKey: targetDayKey }) =>
    requestFocus({ selectors: [eventIdSelector(eventId)], fallback: focusHeading, dayKey: targetDayKey })

  const handleSaved = ({ kind, title, eventId, eventKey, start, type, categoryId, reminderFailureCount }) => {
    const targetDayKey = toDayKey(start)
    const isHidden = isHiddenByFilter({ type, categoryId })

    setForm((current) => ({ ...current, open: false }))

    if (targetDayKey !== dayKey) selectDay(start)

    if (isHidden) {
      const category = categoriesById.get(categoryId)?.title

      setNotice((current) => ({
        id: (current?.id ?? 0) + 1,
        message: t(filterNoticeKey(kind, category), { category: isolate(category) }),
        eventId,
        type,
        categoryId,
      }))
      requestFocus({ selectors: [FILTER_NOTICE_ACTION_SELECTOR], fallback: focusEntry, dayKey: targetDayKey })
      return
    }

    if (reminderFailureCount) {
      notifyReminderFailure(reminderFailureCount)
    } else {
      announce(t(EVENT_STATUS_KEYS[kind], { title: isolate(title) }))
    }
    requestFocus({
      selectors: [eventOpenerSelector(eventKey), eventKeySelector(eventKey), eventIdSelector(eventId)],
      fallback: kind === EVENT_DIALOG_KINDS.create ? focusEntry : focusHeading,
      dayKey: targetDayKey,
    })
  }

  const handleDeleted = (event, scope) => {
    const neighbour = neighbourOf(dayEvents, event)
    const statusKey = scope ? DELETED_STATUS_KEYS[scope] : EVENT_STATUS_KEYS[EVENT_DIALOG_KINDS.remove]

    setRemoval((current) => ({ ...current, open: false }))
    announce(t(statusKey, { title: isolate(event.title), date: dateFormatters.dayFull.format(event.start) }))
    requestFocus({ selectors: [eventKeySelector(neighbour?.key)], fallback: focusHeading })
  }

  const showAllFromNotice = () => {
    const eventId = notice?.eventId

    setNotice(null)
    clearFilters()
    requestFocus({ selectors: [eventIdSelector(eventId)], fallback: focusHeading, awaitsChange: true })
  }

  const dismissNotice = () => {
    setNotice(null)
    focusEntry()?.focus()
  }

  return {
    peek: { ...peek, events: peekEvents, isOpen: peek.isOpen && peekEvents.length > 0 },
    opening,
    openError,
    form,
    removal,
    status,
    notice,
    openPeek,
    closePeek,
    showEvent,
    cancelPendingPeek: () => setPendingPeek(null),
    focusArrival,
    openCreate,
    requestEdit: (event) => openForEvent(EVENT_DIALOG_KINDS.edit, event),
    requestDelete: (event) => openForEvent(EVENT_DIALOG_KINDS.remove, event),
    closeForm,
    closeRemoval,
    handleSaved,
    handleDeleted,
    showAllFromNotice,
    dismissNotice,
    notifyReminderFailure,
  }
}
