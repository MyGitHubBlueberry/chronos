import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import IconButton from '../../../shared/ui/IconButton/IconButton.jsx'
import { XMarkIcon } from '../../../shared/ui/icons/index.js'
import { EVENT_TOAST_ATTRIBUTE, EVENT_TOAST_BLOCK_SIZE_PROPERTY } from '../calendarView.constants.js'
import { FILTER_NOTICE_ACTION_ATTRIBUTE } from '../forms/eventForm.constants.js'
import { publishBlockSize } from '../hooks/publishBlockSize.js'
import styles from './EventNoticeToast.module.css'

const EventNoticeToast = ({ notice, onShowAll, onDismiss }) => {
  const { t } = useTranslation('events')
  const measureRef = publishBlockSize(EVENT_TOAST_BLOCK_SIZE_PROPERTY)

  return (
    <div role="status" className={styles.region}>
      {notice && (
        <div ref={measureRef} className={styles.toast} {...{ [EVENT_TOAST_ATTRIBUTE]: '' }}>
          <p key={notice.id} className={styles.message}>
            {notice.message}
          </p>
          <Button
            variant="default"
            className={styles.action}
            onClick={onShowAll}
            {...{ [FILTER_NOTICE_ACTION_ATTRIBUTE]: '' }}
          >
            {t('filterNotice.showAll')}
          </Button>
          <IconButton label={t('filterNotice.dismiss')} icon={<XMarkIcon />} className={styles.dismiss} onClick={onDismiss} />
        </div>
      )}
    </div>
  )
}

export default EventNoticeToast
