import { useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { toFieldErrors } from '../../../shared/forms/toFieldErrors.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Dialog from '../../../shared/ui/Dialog/Dialog.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import Input from '../../../shared/ui/Input/Input.jsx'
import Textarea from '../../../shared/ui/Textarea/Textarea.jsx'
import { CALENDAR_DEFAULT_COLOR, CALENDAR_TITLE_MAX_LENGTH, NEW_CALENDAR_FIELDS } from '../calendar.constants.js'
import { newCalendarSchema } from '../calendar.schemas.js'
import { useCreateCalendar } from '../queries/useCreateCalendar.js'
import { toCalendarErrorKey } from '../toCalendarErrorKey.js'
import CalendarColorField from './CalendarColorField.jsx'
import styles from './NewCalendarDialog.module.css'

const refocusField = (form, name) => {
  const element = form?.elements.namedItem(name)
  const target = element instanceof RadioNodeList ? element[0] : element

  target?.blur()
  target?.focus()
}

const NewCalendarDialog = ({ open, onClose, onCreated }) => {
  const { t } = useTranslation('calendar')
  const formId = useId()
  const titleHintId = useId()
  const formRef = useRef(null)
  const titleRef = useRef(null)
  const sessionRef = useRef(0)
  const { mutateAsync, isPending, reset } = useCreateCalendar()
  const [fieldErrors, setFieldErrors] = useState({})
  const [formErrorKey, setFormErrorKey] = useState(null)
  const [formKey, setFormKey] = useState(0)

  const handleClose = () => {
    sessionRef.current += 1
    onClose()
    setFieldErrors({})
    setFormErrorKey(null)
    setFormKey((key) => key + 1)
    reset()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (isPending) return

    const parsed = newCalendarSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget)))

    setFormErrorKey(null)

    if (!parsed.success) {
      const errors = toFieldErrors(parsed.error)

      flushSync(() => setFieldErrors(errors))
      refocusField(formRef.current, Object.values(NEW_CALENDAR_FIELDS).find((name) => errors[name]))
      return
    }

    setFieldErrors({})

    const session = sessionRef.current

    try {
      await mutateAsync(parsed.data)
      onCreated(parsed.data.title)

      if (session === sessionRef.current) handleClose()
    } catch (error) {
      if (session === sessionRef.current) setFormErrorKey(toCalendarErrorKey(error))
    }
  }

  const clearFieldError = (name) =>
    setFieldErrors((current) => (current[name] ? { ...current, [name]: undefined } : current))

  const fieldError = (name) => fieldErrors[name] && t(fieldErrors[name])

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      title={t('newCalendarDialog.title')}
      closeLabel={t('newCalendarDialog.close')}
      dismissible={!isPending}
      initialFocusRef={titleRef}
      actions={
        <>
          <Button variant="default" disabled={isPending} onClick={handleClose}>
            {t('newCalendarDialog.cancel')}
          </Button>
          <Button type="submit" form={formId} aria-busy={isPending || undefined}>
            {isPending ? t('newCalendarDialog.submitting') : t('newCalendarDialog.submit')}
          </Button>
        </>
      }
    >
      <form key={formKey} id={formId} ref={formRef} noValidate className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.titleField}>
          <Input
            ref={titleRef}
            label={t('newCalendarDialog.titleLabel')}
            name={NEW_CALENDAR_FIELDS.title}
            required
            maxLength={CALENDAR_TITLE_MAX_LENGTH}
            autoComplete="off"
            onChange={() => clearFieldError(NEW_CALENDAR_FIELDS.title)}
            aria-describedby={titleHintId}
            error={fieldError(NEW_CALENDAR_FIELDS.title)}
          />
          <p id={titleHintId} className={styles.hint}>
            {t('newCalendarDialog.titleHint', { max: CALENDAR_TITLE_MAX_LENGTH })}
          </p>
        </div>
        <Textarea
          label={t('newCalendarDialog.descriptionLabel')}
          name={NEW_CALENDAR_FIELDS.description}
          onChange={() => clearFieldError(NEW_CALENDAR_FIELDS.description)}
          error={fieldError(NEW_CALENDAR_FIELDS.description)}
        />
        <CalendarColorField
          name={NEW_CALENDAR_FIELDS.color}
          label={t('newCalendarDialog.colorLabel')}
          defaultValue={CALENDAR_DEFAULT_COLOR}
          onChange={() => clearFieldError(NEW_CALENDAR_FIELDS.color)}
          error={fieldError(NEW_CALENDAR_FIELDS.color)}
        />
        <FormError>{formErrorKey && t(formErrorKey)}</FormError>
      </form>
    </Dialog>
  )
}

export default NewCalendarDialog
