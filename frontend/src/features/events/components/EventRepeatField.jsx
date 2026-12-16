import { useId } from 'react'
import clsx from 'clsx'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { EVENT_FORM_FIELDS, REPEAT_LABEL_KEYS, REPEAT_OPTIONS } from '../forms/eventForm.constants.js'
import EventRepeatAnnouncer from './EventRepeatAnnouncer.jsx'
import EventRepeatOptions from './EventRepeatOptions.jsx'
import EventRepeatSelect from './EventRepeatSelect.jsx'
import styles from './EventRepeatField.module.css'

const EventRepeatField = ({ repeat, values, fieldError, onChange }) => {
  const { t } = useTranslation('events')
  const selectId = useId()
  const hintId = useId()
  const errorId = useId()
  const { hints, summary, isActive } = repeat
  const error = fieldError(EVENT_FORM_FIELDS.repeat)
  const describedBy = clsx(error && errorId, hints.length > 0 && hintId) || undefined

  return (
    <div className={styles.repeat}>
      <div className={styles.field}>
        <label htmlFor={selectId} className={styles.label}>
          {t('form.repeatLabel')}
        </label>
        <EventRepeatSelect
          id={selectId}
          name={EVENT_FORM_FIELDS.repeat}
          value={values.repeat}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          options={REPEAT_OPTIONS.map((value) => ({ value, label: t(REPEAT_LABEL_KEYS[value]) }))}
          onChange={(value) => onChange(EVENT_FORM_FIELDS.repeat, value)}
        />
        {error && (
          <p id={errorId} className={styles.error}>
            {error}
          </p>
        )}
      </div>
      {isActive && <EventRepeatOptions repeat={repeat} values={values} fieldError={fieldError} onChange={onChange} />}
      {isActive && (
        <div className={styles.footer}>
          <p className={styles.summary}>{summary}</p>
          {hints.length > 0 && (
            <div id={hintId} className={styles.hints}>
              {hints.map((hint) => (
                <p key={hint} className={styles.hint}>
                  {hint}
                </p>
              ))}
            </div>
          )}
        </div>
      )}
      <EventRepeatAnnouncer text={summary ?? ''} />
    </div>
  )
}

export default EventRepeatField
