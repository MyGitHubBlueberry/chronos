import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { toFieldErrors } from '../../../shared/forms/toFieldErrors.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { EVENT_TYPES, RECURRENCE_SCOPES, REMINDER_ANCHORS } from '../events.constants.js'
import { dateFormatters } from '../format/dateFormatters.js'
import { applyAllDayToggle } from '../forms/applyAllDayToggle.js'
import { applyRepeatChange } from '../forms/applyRepeatChange.js'
import { buildRepeatState } from '../forms/buildRepeatState.js'
import {
  EVENT_DATE_FIELDS,
  EVENT_COLOR_FIELD_FALLBACK,
  EVENT_DIALOG_KINDS,
  EVENT_FORM_FIELD_ORDER,
  EVENT_FORM_FIELDS,
  EVENT_FORM_TITLE_KEYS,
  EVENT_MAX_LENGTH_BY_FIELD,
  EVENT_START_FIELDS,
  EVENT_TEXT_FIELDS,
  EVENT_TITLE_MAX_LENGTH,
  MAX_EVENT_DURATION_DAYS,
  REPEAT_NONE,
} from '../forms/eventForm.constants.js'
import { eventFormSchema } from '../forms/eventFormSchema.js'
import { findRepeatErrors } from '../forms/findRepeatErrors.js'
import { findSeriesDayError } from '../forms/findSeriesDayError.js'
import { focusFormField } from '../forms/focusFormField.js'
import { isDayLockedSeries } from '../forms/isDayLockedSeries.js'
import { pickFields } from '../forms/pickFields.js'
import { readFormDates } from '../forms/readFormDates.js'
import { REPEAT_LIMITS_BY_FIELD } from '../forms/repeat.constants.js'
import { resolveDateLocks } from '../forms/resolveDateLocks.js'
import { shiftEndWithStart } from '../forms/shiftEndWithStart.js'
import { toClearedFields } from '../forms/toClearedFields.js'
import { toCreateValues } from '../forms/toCreateValues.js'
import { toServerFieldErrors } from '../forms/toServerFieldErrors.js'
import { toStartSnapshot } from '../forms/toStartSnapshot.js'
import { toUpdateValues } from '../forms/toUpdateValues.js'
import { useCreateEvent } from '../mutations/useCreateEvent.js'
import { useCreateReminder } from '../mutations/useCreateReminder.js'
import { useUpdateEvent } from '../mutations/useUpdateEvent.js'
import { canEditEvent } from '../permissions/canEditEvent.js'
import { canInviteToEvent } from '../permissions/canInviteToEvent.js'
import { calendarDetailQueryOptions } from '../queries/calendarDetailQueryOptions.js'
import { resolveEventColor } from '../viewModels/resolveEventColor.js'

export const useEventForm = ({
  kind,
  initialValues,
  event,
  isRecurring,
  recurrence,
  calendarId,
  categories,
  isLocked = false,
  sessionUserId,
  onClose,
  onSaved,
}) => {
  const { t } = useTranslation('events')
  const queryClient = useQueryClient()
  const formId = useId()
  const formRef = useRef(null)
  const titleRef = useRef(null)
  const formErrorRef = useRef(null)
  const lastStartRef = useRef(toStartSnapshot(initialValues))
  const lockedStashRef = useRef({})
  const allDayStashRef = useRef(null)
  const createEvent = useCreateEvent()
  const updateEvent = useUpdateEvent()
  const createReminder = useCreateReminder()
  const { data: calendar } = useQuery(calendarDetailQueryOptions(calendarId))
  const [values, setValues] = useState(initialValues)
  const [fieldErrors, setFieldErrors] = useState({})
  const [formErrorKey, setFormErrorKey] = useState(null)
  const [stagedReminders, setStagedReminders] = useState([])
  const isEdit = kind === EVENT_DIALOG_KINDS.edit
  const isPending = createEvent.isPending || updateEvent.isPending || isLocked
  const isDayLocked = isDayLockedSeries(recurrence)
  const locksFor = (scope) =>
    resolveDateLocks({ scope, isRelativeReminder: Boolean(event?.isRelativeReminder), isDayLocked })
  const locks = locksFor(values.scope)
  const showAllDay = values.type !== EVENT_TYPES.reminder || initialValues.isAllDay
  const comparedFields = [...EVENT_TEXT_FIELDS, ...EVENT_DATE_FIELDS]
  const isDirty = !isEdit || comparedFields.some((field) => values[field] !== initialValues[field])
  const occurrenceDate = event ? dateFormatters.dayFull.format(event.start) : ''
  const automaticColor =
    resolveEventColor({ categoryId: values.categoryId }, { categories, calendarColor: calendar?.displayColor }) ??
    EVENT_COLOR_FIELD_FALLBACK
  const canUseAutomaticColor = !isEdit || !initialValues.color
  const calendarTimeZone = calendar?.timeZone
  const isRepeatZoneReady = values.isAllDay || Boolean(calendar)

  const isFieldShown = (field) => {
    if (field === EVENT_FORM_FIELDS.endDate) return values.type === EVENT_TYPES.arrangement
    if (field === EVENT_FORM_FIELDS.endTime) return values.type === EVENT_TYPES.arrangement && !values.isAllDay
    if (field === EVENT_FORM_FIELDS.startTime) return !values.isAllDay
    if (field === EVENT_FORM_FIELDS.categoryId) return categories.length > 0

    return true
  }

  const commit = (next, changedFields) => {
    lastStartRef.current = toStartSnapshot(next, lastStartRef.current)
    setValues(next)
    setFieldErrors((current) => {
      const cleared = toClearedFields(changedFields)
      const hasStale = cleared.some((field) => current[field])

      return hasStale ? { ...current, ...Object.fromEntries(cleared.map((field) => [field, undefined])) } : current
    })
  }

  const setField = (field, value) => {
    const changed = field === EVENT_FORM_FIELDS.isAllDay ? applyAllDayToggle(values, value) : applyRepeatChange(values, field, value)
    const next = EVENT_START_FIELDS.includes(field) ? shiftEndWithStart(lastStartRef.current, changed) : changed

    commit(next, [field])
  }

  const setType = (type) => {
    const isLeavingReminder = values.type === EVENT_TYPES.reminder && type !== EVENT_TYPES.reminder

    if (type === EVENT_TYPES.reminder) allDayStashRef.current = values.isAllDay

    const nextAllDay = isLeavingReminder ? (allDayStashRef.current ?? values.isAllDay) : values.isAllDay
    const withType = { ...values, type }
    const next = type === EVENT_TYPES.reminder ? { ...withType, isAllDay: false } : applyAllDayToggle(withType, nextAllDay)

    commit(next, EVENT_DATE_FIELDS)
  }

  const toggleRepeatWeekday = (weekday) =>
    setField(
      EVENT_FORM_FIELDS.repeatWeekdays,
      values.repeatWeekdays.includes(weekday)
        ? values.repeatWeekdays.filter((item) => item !== weekday)
        : [...values.repeatWeekdays, weekday],
    )

  const addStagedReminder = (reminder) =>
    setStagedReminders((current) => [...current, { localId: crypto.randomUUID(), ...reminder }])

  const removeStagedReminder = (localId) =>
    setStagedReminders((current) => current.filter((reminder) => reminder.localId !== localId))

  const setScope = (scope) => {
    const restored = { ...values, ...lockedStashRef.current }
    const { fields } = locksFor(scope)

    lockedStashRef.current = pickFields(restored, fields)
    commit({ ...restored, scope, ...pickFields(initialValues, fields) }, EVENT_DATE_FIELDS)
  }

  const showFieldErrors = (errors) => {
    flushSync(() => setFieldErrors(errors))
    focusFormField(formRef.current, EVENT_FORM_FIELD_ORDER.find((field) => errors[field]))
  }

  const showFormError = (errorKey) => {
    flushSync(() => setFormErrorKey(errorKey))
    formErrorRef.current?.scrollIntoView({ block: 'nearest' })
  }

  const save = async (data) => {
    const { start } = readFormDates(data)
    const saved = { type: data.type, categoryId: data.categoryId, start }

    if (!isEdit) {
      const needsZone = data.repeat !== REPEAT_NONE && !data.isAllDay
      const zone = needsZone
        ? (calendar ?? (await queryClient.ensureQueryData(calendarDetailQueryOptions(calendarId)))).timeZone
        : undefined
      const created = await createEvent.mutateAsync({ calendarId, values: toCreateValues(data, zone) })

      const results = await Promise.allSettled(
        stagedReminders.map((reminder) =>
          createReminder.mutateAsync({
            calendarId,
            eventId: created._id,
            body: {
              type: EVENT_TYPES.reminder,
              title: `Reminder: ${created.title}`.slice(0, EVENT_TITLE_MAX_LENGTH),
              anchor: REMINDER_ANCHORS.beforeStart,
              offset: reminder.offset,
              offset_unit: reminder.offsetUnit,
              occurrence_scope: reminder.occurrenceScope,
              related_occurrence_start_at: reminder.occurrenceScope === RECURRENCE_SCOPES.all ? undefined : created.start_at,
            },
          }),
        ),
      )
      const reminderFailureCount = results.filter((result) => result.status === 'rejected').length

      return { ...saved, eventId: created?._id, eventKey: null, reminderFailureCount }
    }

    const updateValues = toUpdateValues(data, initialValues, event)

    if (Object.keys(updateValues).length === 0) return null

    const scope = isRecurring ? data.scope : undefined
    const isSplit = scope === RECURRENCE_SCOPES.thisAndFuture
    const updated = await updateEvent.mutateAsync({
      calendarId,
      eventId: event.id,
      event,
      values: updateValues,
      scope,
      occurrenceStart: scope && scope !== RECURRENCE_SCOPES.all ? event.occurrenceStart : undefined,
    })

    return {
      ...saved,
      eventId: isSplit ? (updated?._id ?? event.id) : event.id,
      eventKey: isSplit ? null : event.key,
    }
  }

  const handleSubmit = async (submitEvent) => {
    submitEvent.preventDefault()

    if (isPending || !isDirty) return

    const parsed = eventFormSchema.safeParse(values)
    const validationErrors = {
      ...(isEdit ? {} : findRepeatErrors(values)),
      ...(parsed.success ? {} : toFieldErrors(parsed.error)),
    }

    setFormErrorKey(null)

    if (!parsed.success || Object.keys(validationErrors).length > 0) {
      showFieldErrors(validationErrors)
      return
    }

    const seriesError = isEdit
      ? findSeriesDayError(parsed.data, { initial: initialValues, event, recurrence, calendarTimeZone })
      : null

    if (seriesError) {
      showFieldErrors(seriesError)
      return
    }

    setFieldErrors({})

    try {
      const result = await save(parsed.data)

      if (result) {
        onSaved({ kind, title: parsed.data.title, ...result })
      } else {
        onClose()
      }
    } catch (error) {
      const serverErrors = toServerFieldErrors(error, parsed.data, isFieldShown)

      if (serverErrors.formErrorKey) {
        showFormError(serverErrors.formErrorKey)
      } else {
        showFieldErrors(serverErrors.fieldErrors)
      }
    }
  }

  const fieldError = (field) =>
    fieldErrors[field] &&
    t(fieldErrors[field], {
      max: EVENT_MAX_LENGTH_BY_FIELD[field] ?? REPEAT_LIMITS_BY_FIELD[field]?.max,
      min: REPEAT_LIMITS_BY_FIELD[field]?.min,
      days: MAX_EVENT_DURATION_DAYS,
    })
  const titleKey = `${isEdit ? EVENT_FORM_TITLE_KEYS.edit : EVENT_FORM_TITLE_KEYS.create}.${values.type}`
  const submitLabel = isEdit ? t(isPending ? 'form.saving' : 'form.save') : t(isPending ? 'form.creating' : 'form.create')

  const repeat = {
    ...buildRepeatState({ values, calendarTimeZone, isReady: isRepeatZoneReady, isEdit, recurrence, event, t }),
    toggleWeekday: toggleRepeatWeekday,
  }

  const form = {
    formId,
    values,
    locks,
    repeat,
    isEdit,
    event,
    calendarId,
    canManageInvitees: Boolean(calendar && event && canInviteToEvent(calendar, event)),
    canManageReminders: Boolean(calendar && event && canEditEvent(calendar, event, sessionUserId)),
    isRecurring,
    isPending,
    isDirty,
    showAllDay,
    occurrenceDate,
    automaticColor,
    canUseAutomaticColor,
    formErrorKey,
    heading: t(titleKey),
    submitLabel,
    stagedReminders,
    fieldError,
    setField,
    setType,
    setScope,
    addStagedReminder,
    removeStagedReminder,
    handleSubmit,
  }

  return { form, formRef, titleRef, formErrorRef }
}
