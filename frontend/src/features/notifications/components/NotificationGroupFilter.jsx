import { useId } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { NOTIFICATION_GROUP_ORDER } from '../notifications.constants.js'
import scrollChipIntoView from './scrollChipIntoView.js'
import styles from './NotificationGroupFilter.module.css'

const NotificationGroupFilter = ({ group, onGroupChange }) => {
  const { t } = useTranslation('notifications')
  const name = useId()

  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>{t('filtersLabel')}</legend>
      <div className={styles.options}>
        {NOTIFICATION_GROUP_ORDER.map((groupKey) => {
          const label = t(`groups.${groupKey}`)

          return (
            <label key={groupKey} className={styles.option}>
              <input
                type="radio"
                name={name}
                value={groupKey}
                checked={group === groupKey}
                onChange={() => onGroupChange(groupKey)}
                onFocus={scrollChipIntoView}
                className={styles.input}
              />
              <span className={styles.chip}>
                <span className={styles.label} data-label={label}>
                  {label}
                </span>
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

export default NotificationGroupFilter
