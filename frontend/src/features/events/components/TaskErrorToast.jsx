import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import IconButton from '../../../shared/ui/IconButton/IconButton.jsx'
import { XMarkIcon } from '../../../shared/ui/icons/index.js'
import styles from './TaskErrorToast.module.css'

const TaskErrorToast = ({ title, errorKey, onDismiss }) => {
  const { t } = useTranslation('events')

  return (
    <div className={styles.toast}>
      <p role="alert" className={styles.message}>
        {t('timeline.taskError', { title, reason: t(errorKey) })}
      </p>
      <IconButton label={t('timeline.dismissError')} icon={<XMarkIcon />} className={styles.dismiss} onClick={onDismiss} />
    </div>
  )
}

export default TaskErrorToast
