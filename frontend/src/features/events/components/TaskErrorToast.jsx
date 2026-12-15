import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import IconButton from '../../../shared/ui/IconButton/IconButton.jsx'
import { XMarkIcon } from '../../../shared/ui/icons/index.js'
import { EVENT_TOAST_ATTRIBUTE, EVENT_TOAST_BLOCK_SIZE_PROPERTY } from '../calendarView.constants.js'
import { publishBlockSize } from '../hooks/publishBlockSize.js'
import styles from './TaskErrorToast.module.css'

const TaskErrorToast = ({ title, errorKey, onDismiss }) => {
  const { t } = useTranslation('events')
  const measureRef = publishBlockSize(EVENT_TOAST_BLOCK_SIZE_PROPERTY)

  return (
    <div ref={measureRef} className={styles.toast} {...{ [EVENT_TOAST_ATTRIBUTE]: '' }}>
      <p role="alert" className={styles.message}>
        {t('timeline.taskError', { title: isolate(title), reason: t(errorKey) })}
      </p>
      <IconButton label={t('timeline.dismissError')} icon={<XMarkIcon />} className={styles.dismiss} onClick={onDismiss} />
    </div>
  )
}

export default TaskErrorToast
