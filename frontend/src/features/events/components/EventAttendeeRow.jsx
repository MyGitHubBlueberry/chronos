import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Avatar from '../../../shared/ui/Avatar/Avatar.jsx'
import Button from '../../../shared/ui/Button/Button.jsx'
import { ROW_ACTION_ATTRIBUTE } from '../../calendarSettings/calendarSettingsView.constants.js'
import { formatInviteDates } from '../../calendarSettings/format/formatInviteDates.js'
import { toAttendeeLabel } from '../../calendarSettings/format/toAttendeeLabel.js'
import styles from './EventAttendeeRow.module.css'

const EventAttendeeRow = ({ invite, isRecurring, isBusy, onRemove }) => {
  const { t } = useTranslation('events')
  const { t: tInvite } = useTranslation('calendarSettings')
  const label = toAttendeeLabel(invite, tInvite)
  const name = isolate(label)
  const dates = formatInviteDates(invite, { isRecurring, t: tInvite })

  return (
    <li className={styles.row}>
      <Avatar name={label} decorative />
      <div className={styles.text}>
        <p className={styles.name}>{label}</p>
        {dates && <p className={styles.dates}>{dates}</p>}
      </div>
      <Button
        variant="default"
        className={styles.remove}
        aria-label={dates ? tInvite('eventInvite.removeLabel', { name, dates }) : t('invitees.removeLabel', { name })}
        aria-busy={isBusy || undefined}
        onClick={() => !isBusy && onRemove(invite)}
        {...{ [ROW_ACTION_ATTRIBUTE]: invite.id }}
      >
        {t(isBusy ? 'invitees.removing' : 'invitees.remove')}
      </Button>
    </li>
  )
}

export default EventAttendeeRow
