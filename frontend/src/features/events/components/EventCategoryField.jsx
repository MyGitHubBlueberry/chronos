import { useId } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { EVENT_FORM_FIELDS } from '../forms/eventForm.constants.js'
import styles from './EventCategoryField.module.css'

const EventCategoryField = ({ categories, value, error, onChange }) => {
  const { t } = useTranslation('events')
  const errorId = useId()
  const options = [{ id: '', title: t('form.categoryNone'), color: null }, ...categories]

  return (
    <fieldset className={styles.field}>
      <legend className={styles.legend}>{t('form.categoryLabel')}</legend>
      <div className={styles.options}>
        {options.map((option) => (
          <label key={option.id} className={styles.option}>
            <input
              type="radio"
              name={EVENT_FORM_FIELDS.categoryId}
              value={option.id}
              checked={(value ?? '') === option.id}
              className={styles.radio}
              aria-describedby={error ? errorId : undefined}
              aria-invalid={error ? true : undefined}
              onChange={() => onChange(option.id || null)}
            />
            {option.color && <span className={styles.dot} style={{ '--category-color': option.color }} aria-hidden="true" />}
            <span className={styles.label} data-label={option.title}>
              <bdi>{option.title}</bdi>
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </fieldset>
  )
}

export default EventCategoryField
