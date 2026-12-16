import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Avatar from '../../../shared/ui/Avatar/Avatar.jsx'
import Button from '../../../shared/ui/Button/Button.jsx'
import styles from './EventAttendeeRow.module.css'

const attendeeLabel = (invite, t) => invite.invitedName || invite.invitedEmail || t('invitees.unknownRecipient')

const EventAttendeeRow = ({ invite, isBusy, onRemove }) => {
  const { t } = useTranslation('events')
  const label = attendeeLabel(invite, t)

  return (
    <li className={styles.row}>
      <Avatar name={label} decorative />
      <p className={styles.name}>{label}</p>
      <Button
        variant="default"
        className={styles.remove}
        aria-label={t('invitees.removeLabel', { name: isolate(label) })}
        aria-busy={isBusy || undefined}
        onClick={() => !isBusy && onRemove(invite)}
      >
        {t(isBusy ? 'invitees.removing' : 'invitees.remove')}
      </Button>
    </li>
  )
}

export default EventAttendeeRow
