import clsx from 'clsx'
import { useTranslation } from '../../shared/i18n/useTranslation.js'
import { UNREAD_BADGE_MAX } from './appLayout.constants.js'
import styles from './UnreadBadge.module.css'

const UnreadBadge = ({ count, className }) => {
  const { t } = useTranslation('app')

  if (count <= 0) return null

  return (
    <span className={clsx(styles.badge, className)} aria-hidden="true">
      {count > UNREAD_BADGE_MAX ? t('shell.badgeOverflow', { max: UNREAD_BADGE_MAX }) : count}
    </span>
  )
}

export default UnreadBadge
