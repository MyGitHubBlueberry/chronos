import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { RECURRENCE_FREQUENCIES } from '../events.constants.js'
import { EVENT_FORM_FIELDS } from '../forms/eventForm.constants.js'
import EventScopeField from './EventScopeField.jsx'

const EventRepeatPattern = ({ repeat, onChange }) => {
  const { t } = useTranslation('events')
  const isMonthly = repeat.frequency === RECURRENCE_FREQUENCIES.monthly
  const options = isMonthly ? repeat.patterns.monthly : repeat.patterns.yearly

  if (!repeat.isReady || options.length < 2) return null

  return (
    <EventScopeField
      legend={t('form.repeat.patternLabel')}
      options={options.map(({ value, label }) => ({ value, label }))}
      value={isMonthly ? repeat.monthlyMode : repeat.yearlyMode}
      onChange={(mode) => onChange(isMonthly ? EVENT_FORM_FIELDS.repeatMonthlyMode : EVENT_FORM_FIELDS.repeatYearlyMode, mode)}
    />
  )
}

export default EventRepeatPattern
