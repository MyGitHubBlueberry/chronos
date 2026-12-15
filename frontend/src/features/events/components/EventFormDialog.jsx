import { useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { toFieldErrors } from '../../../shared/forms/toFieldErrors.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Dialog from '../../../shared/ui/Dialog/Dialog.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import Input from '../../../shared/ui/Input/Input.jsx'
import SegmentedControl from '../../../shared/ui/SegmentedControl/SegmentedControl.jsx'
import Textarea from '../../../shared/ui/Textarea/Textarea.jsx'
import {
  EVENT_TYPE_LABEL_KEYS,
  EVENT_TYPE_VALUES,
  EVENT_TYPES,
  RECURRENCE_SCOPE_LABEL_KEYS,
  RECURRENCE_SCOPES,
} from '../events.constants.js'
import { dateFormatters } from '../format/dateFormatters.js'
import { applyAllDayToggle } from '../forms/applyAllDayToggle.js'
import {
  EDIT_SCOPE_HINT_KEYS,
  EVENT_DATE_FIELDS,
  EVENT_DESCRIPTION_MAX_LENGTH,
  EVENT_DIALOG_KINDS,
  EVENT_FORM_FIELD_ORDER,
  EVENT_FORM_FIELDS,
  EVENT_FORM_TITLE_KEYS,
  EVENT_MAX_LENGTH_BY_FIELD,
  EVENT_SCOPE_OPTIONS,
  EVENT_START_FIELDS,
  EVENT_TEXT_FIELDS,
  EVENT_TITLE_MAX_LENGTH,
  MAX_EVENT_DURATION_DAYS,
} from '../forms/eventForm.constants.js'
import { eventFormSchema } from '../forms/eventFormSchema.js'
import { findSeriesDayError } from '../forms/findSeriesDayError.js'
import { focusFormField } from '../forms/focusFormField.js'
import { isDayLockedSeries } from '../forms/isDayLockedSeries.js'
import { pickFields } from '../forms/pickFields.js'
import { readFormDates } from '../forms/readFormDates.js'
import { resolveDateLocks } from '../forms/resolveDateLocks.js'
import { shiftEndWithStart } from '../forms/shiftEndWithStart.js'
import { toCreateValues } from '../forms/toCreateValues.js'
import { toRepeatHints } from '../forms/toRepeatHints.js'
import { toServerFieldErrors } from '../forms/toServerFieldErrors.js'
import { toStartSnapshot } from '../forms/toStartSnapshot.js'
import { toUpdateValues } from '../forms/toUpdateValues.js'
import { useCreateEvent } from '../mutations/useCreateEvent.js'
import { useUpdateEvent } from '../mutations/useUpdateEvent.js'
import EventCategoryField from './EventCategoryField.jsx'
import EventDateFields from './EventDateFields.jsx'
import EventRepeatField from './EventRepeatField.jsx'
import EventRepeatSummary from './EventRepeatSummary.jsx'
import EventScopeField from './EventScopeField.jsx'
import styles from './EventFormDialog.module.css'

const EventFormDialog = ({
  open,
  kind,
  initialValues,
  event,
  isRecurring,
  recurrence,
  calendarId,
  categories,
  onClose,
  onSaved,
}) => {
  const { t } = useTranslation('events')
  const formId = useId()
  const formRef = useRef(null)
  const titleRef = useRef(null)
  const formErrorRef = useRef(null)
  const lastStartRef = useRef(toStartSnapshot(initialValues))
  const lockedStashRef = useRef({})
  const allDayStashRef = useRef(null)
  const createEvent = useCreateEvent()
  const updateEvent = useUpdateEvent()
  const [values, setValues] = useState(initialValues)
  const [fieldErrors, setFieldErrors] = useState({})
  const [formErrorKey, setFormErrorKey] = useState(null)
  const isEdit = kind === EVENT_DIALOG_KINDS.edit
  const isPending = createEvent.isPending || updateEvent.isPending
  const isDayLocked = isDayLockedSeries(recurrence)
  const locksFor = (scope) =>
    resolveDateLocks({ scope, isRelativeReminder: Boolean(event?.isRelativeReminder), isDayLocked })
  const locks = locksFor(values.scope)
  const showAllDay = values.type !== EVENT_TYPES.reminder || initialValues.isAllDay
  const comparedFields = [...EVENT_TEXT_FIELDS, ...EVENT_DATE_FIELDS]
  const isDirty = !isEdit || comparedFields.some((field) => values[field] !== initialValues[field])
  const occurrenceDate = event ? dateFormatters.dayFull.format(event.start) : ''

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
      const cleared = changedFields.some((field) => EVENT_DATE_FIELDS.includes(field)) ? EVENT_DATE_FIELDS : changedFields
      const hasStale = cleared.some((field) => current[field])

      return hasStale ? { ...current, ...Object.fromEntries(cleared.map((field) => [field, undefined])) } : current
    })
  }

  const setField = (field, value) => {
    const changed = field === EVENT_FORM_FIELDS.isAllDay ? applyAllDayToggle(values, value) : { ...values, [field]: value }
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
      const created = await createEvent.mutateAsync({ calendarId, values: toCreateValues(data) })

      return { ...saved, eventId: created?._id, eventKey: null }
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

    setFormErrorKey(null)

    if (!parsed.success) {
      showFieldErrors(toFieldErrors(parsed.error))
      return
    }

    const seriesError = isEdit ? findSeriesDayError(parsed.data, { initial: initialValues, event, recurrence }) : null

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
    fieldErrors[field] && t(fieldErrors[field], { max: EVENT_MAX_LENGTH_BY_FIELD[field], days: MAX_EVENT_DURATION_DAYS })
  const titleKey = `${isEdit ? EVENT_FORM_TITLE_KEYS.edit : EVENT_FORM_TITLE_KEYS.create}.${values.type}`
  const submitLabel = isEdit ? t(isPending ? 'form.saving' : 'form.save') : t(isPending ? 'form.creating' : 'form.create')

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t(titleKey)}
      closeLabel={t('form.close')}
      dismissible={!isPending}
      initialFocusRef={titleRef}
      actions={
        <>
          <Button variant="default" disabled={isPending} onClick={onClose}>
            {t('form.cancel')}
          </Button>
          <Button type="submit" form={formId} aria-disabled={!isDirty || undefined} aria-busy={isPending || undefined}>
            {submitLabel}
          </Button>
        </>
      }
    >
      <form id={formId} ref={formRef} noValidate className={styles.form} onSubmit={handleSubmit}>
        <Input
          ref={titleRef}
          label={t('form.titleLabel')}
          name={EVENT_FORM_FIELDS.title}
          value={values.title}
          required
          maxLength={EVENT_TITLE_MAX_LENGTH}
          autoComplete="off"
          error={fieldError(EVENT_FORM_FIELDS.title)}
          onChange={(changeEvent) => setField(EVENT_FORM_FIELDS.title, changeEvent.target.value)}
        />
        {!isEdit && (
          <SegmentedControl
            legend={t('form.typeLegend')}
            name={EVENT_FORM_FIELDS.type}
            options={EVENT_TYPE_VALUES.map((type) => ({ value: type, label: t(EVENT_TYPE_LABEL_KEYS[type]) }))}
            value={values.type}
            onChange={setType}
          />
        )}
        {isEdit && isRecurring && (
          <EventScopeField
            legend={t('form.scopeLegend')}
            options={EVENT_SCOPE_OPTIONS.map((scope) => ({
              value: scope,
              label: t(RECURRENCE_SCOPE_LABEL_KEYS[scope]),
              hint: t(EDIT_SCOPE_HINT_KEYS[scope], { date: occurrenceDate }),
            }))}
            value={values.scope}
            onChange={setScope}
          />
        )}
        <EventDateFields
          values={values}
          fieldError={fieldError}
          showAllDay={showAllDay}
          lockedFields={locks.fields}
          allDayHint={locks.allDayHintKey && t(locks.allDayHintKey)}
          datesHint={locks.datesHintKey && t(locks.datesHintKey)}
          onChange={setField}
        />
        {isEdit ? (
          <EventRepeatSummary value={values.repeat} />
        ) : (
          <EventRepeatField
            value={values.repeat}
            hints={toRepeatHints(values, t)}
            onChange={(repeat) => setField(EVENT_FORM_FIELDS.repeat, repeat)}
          />
        )}
        {categories.length > 0 && (
          <EventCategoryField
            categories={categories}
            value={values.categoryId}
            error={fieldError(EVENT_FORM_FIELDS.categoryId)}
            onChange={(categoryId) => setField(EVENT_FORM_FIELDS.categoryId, categoryId)}
          />
        )}
        <Textarea
          label={t('form.descriptionLabel')}
          name={EVENT_FORM_FIELDS.description}
          value={values.description}
          maxLength={EVENT_DESCRIPTION_MAX_LENGTH}
          error={fieldError(EVENT_FORM_FIELDS.description)}
          onChange={(changeEvent) => setField(EVENT_FORM_FIELDS.description, changeEvent.target.value)}
        />
        <div ref={formErrorRef} className={styles.formError}>
          <FormError>{formErrorKey && t(formErrorKey)}</FormError>
        </div>
      </form>
    </Dialog>
  )
}

export default EventFormDialog
