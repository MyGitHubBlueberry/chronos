import { useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { toFieldErrors } from '../../../shared/forms/toFieldErrors.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import Input from '../../../shared/ui/Input/Input.jsx'
import Textarea from '../../../shared/ui/Textarea/Textarea.jsx'
import { CALENDAR_TITLE_MAX_LENGTH } from '../calendarSettings.constants.js'
import { calendarFormSchema } from '../calendarSettings.schemas.js'
import { CALENDAR_FORM_FIELDS } from '../calendarSettingsView.constants.js'
import { useUpdateCalendar } from '../mutations/useUpdateCalendar.js'
import { toCalendarSettingsErrorKey } from '../toCalendarSettingsErrorKey.js'
import ColorSwatchField from './ColorSwatchField.jsx'
import LiveStatus from './LiveStatus.jsx'
import styles from './CalendarDetailsForm.module.css'

const toFormValues = (calendar) => ({
  [CALENDAR_FORM_FIELDS.title]: calendar.title,
  [CALENDAR_FORM_FIELDS.description]: calendar.description,
  [CALENDAR_FORM_FIELDS.color]: calendar.color,
})

const CalendarDetailsForm = ({ calendar }) => {
  const { t } = useTranslation('calendarSettings')
  const titleHintId = useId()
  const titleRef = useRef(null)
  const { mutate, isPending, isSuccess, error, reset } = useUpdateCalendar()
  const [values, setValues] = useState(() => toFormValues(calendar))
  const [fieldErrors, setFieldErrors] = useState({})
  const saved = toFormValues(calendar)
  const isDirty = Object.values(CALENDAR_FORM_FIELDS).some((field) => values[field] !== saved[field])

  const setField = (field, value) => {
    if (isSuccess || error) reset()
    setValues((current) => ({ ...current, [field]: value }))
    setFieldErrors((current) => (current[field] ? { ...current, [field]: undefined } : current))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (isPending || !isDirty) return

    const parsed = calendarFormSchema.safeParse(values)

    if (!parsed.success) {
      flushSync(() => setFieldErrors(toFieldErrors(parsed.error)))
      titleRef.current?.focus()
      return
    }

    setFieldErrors({})
    mutate(
      { calendarId: calendar.id, values: parsed.data },
      { onSuccess: () => setValues((current) => ({ ...current, ...parsed.data })) },
    )
  }

  const fieldError = (field) => fieldErrors[field] && t(fieldErrors[field], { max: CALENDAR_TITLE_MAX_LENGTH })

  return (
    <form noValidate className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <Input
          ref={titleRef}
          label={t('details.titleLabel')}
          name={CALENDAR_FORM_FIELDS.title}
          value={values[CALENDAR_FORM_FIELDS.title]}
          onChange={(event) => setField(CALENDAR_FORM_FIELDS.title, event.target.value)}
          required
          maxLength={CALENDAR_TITLE_MAX_LENGTH}
          autoComplete="off"
          aria-describedby={titleHintId}
          error={fieldError(CALENDAR_FORM_FIELDS.title)}
        />
        <p id={titleHintId} className={styles.hint}>
          {t('details.titleHint', { max: CALENDAR_TITLE_MAX_LENGTH })}
        </p>
      </div>
      <Textarea
        label={t('details.descriptionLabel')}
        name={CALENDAR_FORM_FIELDS.description}
        value={values[CALENDAR_FORM_FIELDS.description]}
        onChange={(event) => setField(CALENDAR_FORM_FIELDS.description, event.target.value)}
      />
      <ColorSwatchField
        label={t('details.colorLabel')}
        value={values[CALENDAR_FORM_FIELDS.color]}
        onChange={(color) => setField(CALENDAR_FORM_FIELDS.color, color)}
      />
      <FormError>{error && t(toCalendarSettingsErrorKey(error))}</FormError>
      <div className={styles.footer}>
        <Button type="submit" aria-disabled={!isDirty && !isPending} aria-busy={isPending || undefined}>
          {isPending ? t('details.saving') : t('details.save')}
        </Button>
        <LiveStatus>{isSuccess && !isDirty ? t('details.saved') : ''}</LiveStatus>
      </div>
    </form>
  )
}

export default CalendarDetailsForm
