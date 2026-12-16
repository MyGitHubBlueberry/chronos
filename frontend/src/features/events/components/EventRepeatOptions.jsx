import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { RECURRENCE_FREQUENCIES } from '../events.constants.js'
import { EVENT_FORM_FIELDS } from '../forms/eventForm.constants.js'
import { REPEAT_PATTERN_FREQUENCIES } from '../forms/repeat.constants.js'
import EventRepeatEnd from './EventRepeatEnd.jsx'
import EventRepeatInterval from './EventRepeatInterval.jsx'
import EventRepeatPattern from './EventRepeatPattern.jsx'
import EventRepeatWeekdays from './EventRepeatWeekdays.jsx'
import styles from './EventRepeatOptions.module.css'

const EventRepeatOptions = ({ repeat, values, fieldError, onChange }) => {
  const { t } = useTranslation('events')

  return (
    <div role="group" aria-label={t('form.repeat.optionsLabel')} className={styles.options}>
      {repeat.isCustom && (
        <EventRepeatInterval
          interval={values.repeatInterval}
          frequency={values.repeatFrequency}
          error={fieldError(EVENT_FORM_FIELDS.repeatInterval)}
          onChange={onChange}
        />
      )}
      {repeat.isCustom && repeat.frequency === RECURRENCE_FREQUENCIES.weekly && (
        <EventRepeatWeekdays options={repeat.weekdayOptions} onToggle={repeat.toggleWeekday} />
      )}
      {repeat.isCustom && REPEAT_PATTERN_FREQUENCIES.includes(repeat.frequency) && (
        <EventRepeatPattern repeat={repeat} onChange={onChange} />
      )}
      <EventRepeatEnd values={values} fieldError={fieldError} onChange={onChange} />
    </div>
  )
}

export default EventRepeatOptions
