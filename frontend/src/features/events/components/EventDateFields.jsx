import { useId } from 'react'
import clsx from 'clsx'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Input from '../../../shared/ui/Input/Input.jsx'
import Switch from '../../../shared/ui/Switch/Switch.jsx'
import { EVENT_TYPES } from '../events.constants.js'
import { DATE_LABEL_KEYS, EVENT_FORM_FIELDS } from '../forms/eventForm.constants.js'
import styles from './EventDateFields.module.css'

const EventDateFields = ({ values, fieldError, showAllDay, lockedFields, allDayHint, datesHint, onChange }) => {
  const { t } = useTranslation('events')
  const allDayHintId = useId()
  const datesHintId = useId()
  const labels = DATE_LABEL_KEYS[values.type]
  const hasEnd = values.type === EVENT_TYPES.arrangement
  const showTime = !values.isAllDay
  const isAllDayLocked = lockedFields.includes(EVENT_FORM_FIELDS.isAllDay)
  const allDayDescribedBy = (allDayHint && allDayHintId) || (isAllDayLocked && datesHint && datesHintId) || undefined

  const dateInput = (field, type) => {
    const isLocked = lockedFields.includes(field)

    return (
      <Input
        key={field}
        type={type}
        label={t(labels[field])}
        name={field}
        value={values[field]}
        required
        readOnly={isLocked}
        aria-describedby={isLocked && datesHint ? datesHintId : undefined}
        error={fieldError(field)}
        className={clsx(styles.input, isLocked && styles.locked)}
        onChange={(event) => onChange(field, event.target.value)}
      />
    )
  }

  const handleAllDayClick = (event) => {
    if (isAllDayLocked) event.preventDefault()
  }

  return (
    <div className={styles.dates}>
      {showAllDay && (
        <div className={clsx(styles.allDay, isAllDayLocked && styles.allDayLocked)}>
          <Switch
            label={t('form.allDay')}
            name={EVENT_FORM_FIELDS.isAllDay}
            checked={values.isAllDay}
            aria-disabled={isAllDayLocked || undefined}
            aria-describedby={allDayDescribedBy}
            onClick={handleAllDayClick}
            onChange={(event) => {
              if (!isAllDayLocked) onChange(EVENT_FORM_FIELDS.isAllDay, event.target.checked)
            }}
          />
          {allDayHint && (
            <p id={allDayHintId} className={styles.hint}>
              {allDayHint}
            </p>
          )}
        </div>
      )}
      <div className={clsx(styles.grid, !showTime && !hasEnd && styles.single)}>
        {dateInput(EVENT_FORM_FIELDS.startDate, 'date')}
        {showTime && dateInput(EVENT_FORM_FIELDS.startTime, 'time')}
        {hasEnd && dateInput(EVENT_FORM_FIELDS.endDate, 'date')}
        {hasEnd && showTime && dateInput(EVENT_FORM_FIELDS.endTime, 'time')}
      </div>
      {datesHint && (
        <p id={datesHintId} className={styles.hint}>
          {datesHint}
        </p>
      )}
    </div>
  )
}

export default EventDateFields
