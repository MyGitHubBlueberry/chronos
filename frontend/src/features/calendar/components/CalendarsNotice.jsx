import { useEffect, useRef } from 'react'
import clsx from 'clsx'
import { isolate, isolateValues } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import IconButton from '../../../shared/ui/IconButton/IconButton.jsx'
import { ICON_BUTTON_SIZES } from '../../../shared/ui/IconButton/IconButton.constants.js'
import { XMarkIcon } from '../../../shared/ui/icons/index.js'
import { CALENDAR_NOTICE_TONES } from '../calendar.constants.js'
import styles from './CalendarsNotice.module.css'

const CalendarsNotice = ({ notice, onUndo, onDismiss }) => {
  const { t } = useTranslation('calendar')
  const undoRef = useRef(null)
  const undoCalendar = notice?.undoCalendar

  useEffect(() => {
    if (notice?.focusUndo) undoRef.current?.focus()
  }, [notice])

  return (
    <div role="status" className={styles.region}>
      {notice && (
        <div className={clsx(styles.notice, notice.tone === CALENDAR_NOTICE_TONES.error && styles.error)}>
          <p className={styles.message}>{t(notice.messageKey, isolateValues(notice.values))}</p>
          {undoCalendar && (
            <Button
              ref={undoRef}
              variant="default"
              aria-label={t('notices.undoLabel', { title: isolate(undoCalendar.title) })}
              className={styles.undo}
              onClick={onUndo}
            >
              {t('notices.undo')}
            </Button>
          )}
          <IconButton size={ICON_BUTTON_SIZES.sm} label={t('notices.dismiss')} icon={<XMarkIcon />} onClick={onDismiss} />
        </div>
      )}
    </div>
  )
}

export default CalendarsNotice
