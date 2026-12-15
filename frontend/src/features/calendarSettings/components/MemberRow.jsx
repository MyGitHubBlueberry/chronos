import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Avatar from '../../../shared/ui/Avatar/Avatar.jsx'
import Button from '../../../shared/ui/Button/Button.jsx'
import { ROW_ACTION_ATTRIBUTE } from '../calendarSettingsView.constants.js'
import { formatSettingsDate } from '../format/formatSettingsDate.js'
import { getMemberLabel } from '../format/getMemberLabel.js'
import MetaLine from './MetaLine.jsx'
import styles from './MemberRow.module.css'

const memberMetaParts = (member, t) => {
  if (member.isOwner) return [t('members.owner')]

  const joined = formatSettingsDate(member.joinedAt)

  return [t('members.member'), joined && t('members.joined', { date: joined })]
}

const MemberRow = ({ member, canManage, onManage }) => {
  const { t } = useTranslation('calendarSettings')
  const label = getMemberLabel(member, t)
  const hasName = Boolean(member.displayName || member.login)

  return (
    <li className={styles.row}>
      <Avatar name={hasName ? label : null} decorative />
      <div className={styles.text}>
        <p className={styles.name}>
          <span className={styles.nameLabel}>{label}</span>
          {member.isMe && <span className={styles.you}>{t('members.you')}</span>}
        </p>
        <MetaLine className={styles.meta} parts={memberMetaParts(member, t)} />
      </div>
      {canManage && (
        <Button
          variant="default"
          className={styles.manage}
          aria-label={t('members.manageLabel', { name: isolate(label) })}
          onClick={() => onManage(member.userId)}
          {...{ [ROW_ACTION_ATTRIBUTE]: member.userId }}
        >
          {t('members.manage')}
        </Button>
      )}
    </li>
  )
}

export default MemberRow
