import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { SETTINGS_COLORS, SETTINGS_FALLBACK_COLOR } from '../calendarSettingsView.constants.js'
import styles from './CalendarDetailsSummary.module.css'

const CalendarDetailsSummary = ({ calendar }) => {
  const { t } = useTranslation('calendarSettings')
  const colorNameKey = SETTINGS_COLORS.find(({ value }) => value === calendar.color)?.nameKey

  return (
    <div className={styles.summary}>
      <dl className={styles.list}>
        <div className={styles.row}>
          <dt className={styles.label}>{t('details.titleLabel')}</dt>
          <dd className={styles.value}>{calendar.title}</dd>
        </div>
        <div className={styles.row}>
          <dt className={styles.label}>{t('details.descriptionLabel')}</dt>
          <dd className={styles.value}>{calendar.description || t('details.noDescription')}</dd>
        </div>
        <div className={styles.row}>
          <dt className={styles.label}>{t('details.colorLabel')}</dt>
          <dd className={styles.value}>
            <span
              className={styles.dot}
              style={{ '--calendar-color': calendar.color ?? SETTINGS_FALLBACK_COLOR }}
              aria-hidden="true"
            />
            {colorNameKey ? t(colorNameKey) : (calendar.color ?? t('details.noColor'))}
          </dd>
        </div>
      </dl>
      <p className={styles.footer}>{t('details.readOnlyFooter')}</p>
    </div>
  )
}

export default CalendarDetailsSummary
