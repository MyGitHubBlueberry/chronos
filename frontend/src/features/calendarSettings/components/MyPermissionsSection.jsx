import clsx from 'clsx'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Disclosure from '../../../shared/ui/Disclosure/Disclosure.jsx'
import { CheckIcon, ICON_SIZES, XMarkIcon } from '../../../shared/ui/icons/index.js'
import { PERMISSION_GROUPS } from '../calendarSettingsView.constants.js'
import SettingsList from './SettingsList.jsx'
import styles from './MyPermissionsSection.module.css'

const MyPermissionsSection = ({ permissions }) => {
  const { t } = useTranslation('calendarSettings')

  return (
    <Disclosure title={t('myPermissions.title')} headingLevel={2}>
      <div className={styles.stack}>
        {PERMISSION_GROUPS.map((group) => (
          <section key={group.id} className={styles.group}>
            <h3 className={styles.groupTitle}>{t(group.labelKey)}</h3>
            <SettingsList>
              {group.names.map((name) => {
                const isAllowed = permissions[name] === true
                const Glyph = isAllowed ? CheckIcon : XMarkIcon

                return (
                  <li key={name} className={styles.row}>
                    <span className={styles.label}>{t(`permissions.${name}`)}</span>
                    <span className={clsx(styles.glyph, isAllowed && styles.allowed)}>
                      <Glyph size={ICON_SIZES.medium} />
                      <span className={styles.visuallyHidden}>
                        {isAllowed ? t('myPermissions.allowed') : t('myPermissions.notAllowed')}
                      </span>
                    </span>
                  </li>
                )
              })}
            </SettingsList>
          </section>
        ))}
        <p className={styles.footnote}>{t('myPermissions.footer')}</p>
      </div>
    </Disclosure>
  )
}

export default MyPermissionsSection
