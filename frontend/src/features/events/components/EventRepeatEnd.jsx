import { useId } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Input from '../../../shared/ui/Input/Input.jsx'
import { RECURRENCE_END_MODES } from '../events.constants.js'
import { EVENT_FORM_FIELDS } from '../forms/eventForm.constants.js'
import { parseWholeNumber } from '../forms/parseWholeNumber.js'
import {
  REPEAT_COUNT_LIMITS,
  REPEAT_END_LABEL_KEYS,
  REPEAT_END_OPTIONS,
  REPEAT_PLURAL_FALLBACK_COUNT,
} from '../forms/repeat.constants.js'
import EventRepeatRow from './EventRepeatRow.jsx'
import EventRepeatSelect from './EventRepeatSelect.jsx'
import styles from './EventRepeatEnd.module.css'

const EventRepeatEnd = ({ values, fieldError, onChange }) => {
  const { t } = useTranslation('events')
  const selectId = useId()
  const errorId = useId()
  const isUntil = values.repeatEnd === RECURRENCE_END_MODES.until
  const isCount = values.repeatEnd === RECURRENCE_END_MODES.count
  const untilError = isUntil && fieldError(EVENT_FORM_FIELDS.repeatUntil)
  const countError = isCount && fieldError(EVENT_FORM_FIELDS.repeatCount)
  const count = parseWholeNumber(values.repeatCount) ?? REPEAT_PLURAL_FALLBACK_COUNT

  return (
    <EventRepeatRow label={t('form.repeat.ends')} controlId={selectId} error={untilError || countError} errorId={errorId}>
      <div className={styles.mode}>
        <EventRepeatSelect
          id={selectId}
          name={EVENT_FORM_FIELDS.repeatEnd}
          value={values.repeatEnd}
          options={REPEAT_END_OPTIONS.map((value) => ({ value, label: t(REPEAT_END_LABEL_KEYS[value]) }))}
          onChange={(value) => onChange(EVENT_FORM_FIELDS.repeatEnd, value)}
        />
      </div>
      {isUntil && (
        <Input
          type="date"
          name={EVENT_FORM_FIELDS.repeatUntil}
          value={values.repeatUntil}
          min={values.startDate || undefined}
          required
          className={styles.until}
          aria-label={t('form.repeat.untilLabel')}
          aria-invalid={untilError ? true : undefined}
          aria-describedby={untilError ? errorId : undefined}
          onChange={(event) => onChange(EVENT_FORM_FIELDS.repeatUntil, event.target.value)}
        />
      )}
      {isCount && (
        <div className={styles.count}>
          <Input
            type="number"
            inputMode="numeric"
            name={EVENT_FORM_FIELDS.repeatCount}
            value={values.repeatCount}
            min={REPEAT_COUNT_LIMITS.min}
            max={REPEAT_COUNT_LIMITS.max}
            required
            className={styles.countInput}
            aria-label={t('form.repeat.countLabel')}
            aria-invalid={countError ? true : undefined}
            aria-describedby={countError ? errorId : undefined}
            onChange={(event) => onChange(EVENT_FORM_FIELDS.repeatCount, event.target.value)}
          />
          <span className={styles.countUnit}>{t('form.repeat.occurrences', { count })}</span>
        </div>
      )}
    </EventRepeatRow>
  )
}

export default EventRepeatEnd
