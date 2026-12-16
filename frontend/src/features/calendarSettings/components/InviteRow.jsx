import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import { EnvelopeIcon, ICON_SIZES, LinkIcon } from '../../../shared/ui/icons/index.js'
import { ROW_ACTION_ATTRIBUTE } from '../calendarSettingsView.constants.js'
import { formatInviteDates } from '../format/formatInviteDates.js'
import { formatSettingsDate } from '../format/formatSettingsDate.js'
import MetaLine from './MetaLine.jsx'
import styles from './InviteRow.module.css'

const inviteTitle = (invite, t) =>
  invite.isJoinLink ? t('invites.joinLink') : invite.invitedEmail || invite.invitedName || t('invites.unknownRecipient')

const inviteEventLabel = (invite, t) =>
  invite.eventTitle ? t('eventInvite.forEventTitled', { title: isolate(invite.eventTitle) }) : t('eventInvite.forEvent')

const inviteMetaParts = (invite, dates, t) => {
  const expires = formatSettingsDate(invite.expiresAt)

  if (invite.isJoinLink) return [expires ? t('invites.expires', { date: expires }) : t('invites.noExpiry')]

  const sent = formatSettingsDate(invite.createdAt)

  return [
    t('invites.pending'),
    sent && t('invites.pendingSent', { date: sent }),
    invite.eventId && inviteEventLabel(invite, t),
    dates,
  ]
}

const revokeLabel = (invite, { title, dates, t }) => {
  if (!invite.isJoinLink) {
    return dates
      ? t('eventInvite.revokeLabel', { name: isolate(title), dates })
      : t('invites.revokeLabel', { name: isolate(title) })
  }

  const expires = formatSettingsDate(invite.expiresAt)

  return expires ? t('invites.revokeLinkLabel', { date: expires }) : t('invites.revokeLinkNoExpiryLabel')
}

const InviteRow = ({ invite, isRecurring, isRevoking, onRevoke }) => {
  const { t } = useTranslation('calendarSettings')
  const title = inviteTitle(invite, t)
  const dates = formatInviteDates(invite, { isRecurring, t })
  const Icon = invite.isJoinLink ? LinkIcon : EnvelopeIcon

  return (
    <li className={styles.row}>
      <span className={styles.icon} aria-hidden="true">
        <Icon size={ICON_SIZES.medium} />
      </span>
      <div className={styles.text}>
        <p className={styles.title}>{title}</p>
        <MetaLine className={styles.meta} parts={inviteMetaParts(invite, dates, t)} />
      </div>
      <Button
        variant="default"
        className={styles.revoke}
        aria-label={revokeLabel(invite, { title, dates, t })}
        aria-busy={isRevoking || undefined}
        onClick={() => !isRevoking && onRevoke(invite.id)}
        {...{ [ROW_ACTION_ATTRIBUTE]: invite.id }}
      >
        {isRevoking ? t('invites.revoking') : t('invites.revoke')}
      </Button>
    </li>
  )
}

export default InviteRow
