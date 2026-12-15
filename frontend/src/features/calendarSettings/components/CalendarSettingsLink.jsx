import { generatePath, Link as RouterLink } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import IconButton from '../../../shared/ui/IconButton/IconButton.jsx'
import { GearIcon } from '../../../shared/ui/icons/index.js'

const CalendarSettingsLink = ({ calendarId, className }) => {
  const { t } = useTranslation('calendarSettings')

  return (
    <IconButton
      as={RouterLink}
      to={generatePath(ROUTES.calendarSettings, { calendarId })}
      label={t('entry.label')}
      icon={<GearIcon />}
      className={className}
    />
  )
}

export default CalendarSettingsLink
