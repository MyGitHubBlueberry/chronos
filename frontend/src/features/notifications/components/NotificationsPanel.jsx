import { useEffect, useId, useRef } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import IconButton from '../../../shared/ui/IconButton/IconButton.jsx'
import { ICON_BUTTON_SIZES } from '../../../shared/ui/IconButton/IconButton.constants.js'
import { XMarkIcon } from '../../../shared/ui/icons/index.js'
import NotificationsPanelContent from './NotificationsPanelContent.jsx'
import styles from './NotificationsPanel.module.css'

const NotificationsPanel = ({ id, open, panelRef, onClose, onNavigate }) => {
  const { t } = useTranslation('notifications')
  const headingId = useId()
  const headingRef = useRef(null)

  useEffect(() => {
    if (!open) return

    panelRef.current?.scrollTo(0, 0)
    headingRef.current?.focus()
  }, [open, panelRef])

  return (
    <aside id={id} ref={panelRef} hidden={!open} aria-labelledby={headingId} className={styles.panel}>
      <div className={styles.header}>
        <h2 id={headingId} ref={headingRef} tabIndex={-1} className={styles.heading}>
          {t('title')}
        </h2>
        <IconButton label={t('close')} icon={<XMarkIcon />} size={ICON_BUTTON_SIZES.sm} onClick={onClose} />
      </div>
      <div className={styles.content}>
        {open && <NotificationsPanelContent onNavigate={onNavigate} focusFallbackRef={headingRef} />}
      </div>
    </aside>
  )
}

export default NotificationsPanel
