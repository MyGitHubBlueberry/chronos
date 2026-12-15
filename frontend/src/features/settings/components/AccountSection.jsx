import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Avatar from '../../../shared/ui/Avatar/Avatar.jsx'
import { AVATAR_SIZES } from '../../../shared/ui/Avatar/Avatar.constants.js'
import { ACCOUNT_DETAIL_FIELDS } from '../settings.constants.js'
import SettingsGroup from './SettingsGroup.jsx'
import SettingsRow from './SettingsRow.jsx'
import SettingsSection from './SettingsSection.jsx'
import styles from './AccountSection.module.css'

const AccountSection = ({ user }) => {
  const { t } = useTranslation('settings')
  const name = user.display_name || user.login
  const details = ACCOUNT_DETAIL_FIELDS.filter((field) => user[field])

  return (
    <SettingsSection title={t('account.title')} footer={t('account.footer')}>
      <SettingsGroup>
        {name && (
          <div className={styles.profile}>
            <Avatar name={name} size={AVATAR_SIZES.lg} decorative />
            <p className={styles.name}>{name}</p>
          </div>
        )}
        {details.length > 0 && (
          <dl className={styles.details}>
            {details.map((field) => (
              <SettingsRow key={field} label={t(`account.${field}`)} value={user[field]} />
            ))}
          </dl>
        )}
      </SettingsGroup>
    </SettingsSection>
  )
}

export default AccountSection
