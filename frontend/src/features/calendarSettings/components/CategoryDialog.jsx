import { useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { toFieldErrors } from '../../../shared/forms/toFieldErrors.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Dialog from '../../../shared/ui/Dialog/Dialog.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import Input from '../../../shared/ui/Input/Input.jsx'
import { useCreateCategory } from '../../events/mutations/useCreateCategory.js'
import { useUpdateCategory } from '../../events/mutations/useUpdateCategory.js'
import { CALENDAR_SETTINGS_ERROR_KEYS } from '../calendarSettings.constants.js'
import { categoryFormSchema } from '../calendarSettings.schemas.js'
import { CATEGORY_FORM_FIELDS, CATEGORY_TITLE_MAX_LENGTH, SETTINGS_DEFAULT_COLOR } from '../calendarSettingsView.constants.js'
import { toCalendarSettingsErrorKey } from '../toCalendarSettingsErrorKey.js'
import ColorSwatchField from './ColorSwatchField.jsx'
import styles from './CategoryDialog.module.css'

const CategoryDialog = ({ open, calendarId, category, onClose }) => {
  const { t } = useTranslation('calendarSettings')
  const formId = useId()
  const titleHintId = useId()
  const titleRef = useRef(null)
  const createCategory = useCreateCategory()
  const updateCategory = useUpdateCategory()
  const isEditing = Boolean(category)
  const isPending = createCategory.isPending || updateCategory.isPending
  const [title, setTitle] = useState(category?.title ?? '')
  const [color, setColor] = useState(category?.color ?? SETTINGS_DEFAULT_COLOR)
  const [fieldErrors, setFieldErrors] = useState({})
  const [formErrorKey, setFormErrorKey] = useState(null)

  const clearFieldError = (field) =>
    setFieldErrors((current) => (current[field] ? { ...current, [field]: undefined } : current))

  const showFieldErrors = (errors) => {
    flushSync(() => setFieldErrors(errors))
    titleRef.current?.focus()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (isPending) return

    const parsed = categoryFormSchema.safeParse({
      [CATEGORY_FORM_FIELDS.title]: title,
      [CATEGORY_FORM_FIELDS.color]: color,
    })

    setFormErrorKey(null)

    if (!parsed.success) {
      showFieldErrors(toFieldErrors(parsed.error))
      return
    }

    setFieldErrors({})

    try {
      if (isEditing) {
        await updateCategory.mutateAsync({ calendarId, categoryId: category.id, values: parsed.data })
      } else {
        await createCategory.mutateAsync({ calendarId, values: parsed.data })
      }

      onClose()
    } catch (error) {
      const errorKey = toCalendarSettingsErrorKey(error)

      if (errorKey === CALENDAR_SETTINGS_ERROR_KEYS.categoryTitleInUse) {
        showFieldErrors({ [CATEGORY_FORM_FIELDS.title]: errorKey })
      } else {
        setFormErrorKey(errorKey)
      }
    }
  }

  const fieldError = (field) => fieldErrors[field] && t(fieldErrors[field], { max: CATEGORY_TITLE_MAX_LENGTH })
  const submitLabel = isEditing
    ? t(isPending ? 'categoryDialog.saving' : 'categoryDialog.save')
    : t(isPending ? 'categoryDialog.creating' : 'categoryDialog.create')

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={isEditing ? t('categoryDialog.editTitle') : t('categoryDialog.createTitle')}
      closeLabel={t('common.close')}
      dismissible={!isPending}
      initialFocusRef={titleRef}
      actions={
        <>
          <Button variant="default" disabled={isPending} onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" form={formId} aria-busy={isPending || undefined}>
            {submitLabel}
          </Button>
        </>
      }
    >
      <form id={formId} noValidate className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <Input
            ref={titleRef}
            label={t('categoryDialog.titleLabel')}
            name={CATEGORY_FORM_FIELDS.title}
            value={title}
            onChange={(event) => {
              setTitle(event.target.value)
              clearFieldError(CATEGORY_FORM_FIELDS.title)
            }}
            required
            maxLength={CATEGORY_TITLE_MAX_LENGTH}
            autoComplete="off"
            aria-describedby={titleHintId}
            error={fieldError(CATEGORY_FORM_FIELDS.title)}
          />
          <p id={titleHintId} className={styles.hint}>
            {t('categoryDialog.titleHint', { max: CATEGORY_TITLE_MAX_LENGTH })}
          </p>
        </div>
        <ColorSwatchField
          label={t('categoryDialog.colorLabel')}
          value={color}
          onChange={(nextColor) => {
            setColor(nextColor)
            clearFieldError(CATEGORY_FORM_FIELDS.color)
          }}
          error={fieldError(CATEGORY_FORM_FIELDS.color)}
        />
        <FormError>{formErrorKey && t(formErrorKey)}</FormError>
      </form>
    </Dialog>
  )
}

export default CategoryDialog
