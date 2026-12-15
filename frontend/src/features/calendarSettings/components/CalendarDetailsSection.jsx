import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Disclosure from '../../../shared/ui/Disclosure/Disclosure.jsx'
import CalendarDetailsForm from './CalendarDetailsForm.jsx'
import CalendarDetailsSummary from './CalendarDetailsSummary.jsx'

const CalendarDetailsSection = ({ calendar, canEdit }) => {
  const { t } = useTranslation('calendarSettings')

  return (
    <Disclosure title={t('details.title')} headingLevel={2} defaultOpen>
      {canEdit ? <CalendarDetailsForm calendar={calendar} /> : <CalendarDetailsSummary calendar={calendar} />}
    </Disclosure>
  )
}

export default CalendarDetailsSection
