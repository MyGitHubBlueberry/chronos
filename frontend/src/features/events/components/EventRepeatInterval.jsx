import { useId } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Input from '../../../shared/ui/Input/Input.jsx'
import { EVENT_FORM_FIELDS } from '../forms/eventForm.constants.js'
import { parseWholeNumber } from '../forms/parseWholeNumber.js'
import {
  REPEAT_FREQUENCY_OPTIONS,
  REPEAT_INTERVAL_LIMITS,
  REPEAT_PLURAL_FALLBACK_COUNT,
  REPEAT_UNIT_KEYS,
} from '../forms/repeat.constants.js'
import EventRepeatRow from './EventRepeatRow.jsx'
import EventRepeatSelect from './EventRepeatSelect.jsx'
import styles from './EventRepeatInterval.module.css'

const EventRepeatInterval = ({ interval, frequency, error, onChange }) => {
  const { t } = useTranslation('events')
  const inputId = useId()
  const errorId = useId()
  const count = parseWholeNumber(interval) ?? REPEAT_PLURAL_FALLBACK_COUNT

  return (
    <EventRepeatRow label={t('form.repeat.every')} controlId={inputId} error={error} errorId={errorId}>
      <Input
        id={inputId}
        type="number"
        inputMode="numeric"
        name={EVENT_FORM_FIELDS.repeatInterval}
        value={interval}
        min={REPEAT_INTERVAL_LIMITS.min}
        max={REPEAT_INTERVAL_LIMITS.max}
        required
        className={styles.interval}
        aria-label={t('form.repeat.intervalLabel')}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(EVENT_FORM_FIELDS.repeatInterval, event.target.value)}
      />
      <div className={styles.unit}>
        <EventRepeatSelect
          name={EVENT_FORM_FIELDS.repeatFrequency}
          value={frequency}
          aria-label={t('form.repeat.frequencyLabel')}
          options={REPEAT_FREQUENCY_OPTIONS.map((value) => ({ value, label: t(REPEAT_UNIT_KEYS[value], { count }) }))}
          onChange={(value) => onChange(EVENT_FORM_FIELDS.repeatFrequency, value)}
        />
      </div>
    </EventRepeatRow>
  )
}

export default EventRepeatInterval
