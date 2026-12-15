import { useId } from 'react'
import clsx from 'clsx'
import IconButton from '../IconButton/IconButton.jsx'
import { XMarkIcon } from '../icons/index.js'
import useModalDialog from '../Dialog/useModalDialog.js'
import useSheetSwipe from './useSheetSwipe.js'
import styles from './BottomSheet.module.css'

const BottomSheet = ({ open, onClose, title, closeLabel, children, dismissible = true, initialFocusRef, className }) => {
  const titleId = useId()
  const { dialogRef, dialogProps } = useModalDialog({ open, onClose, dismissible, initialFocusRef })
  const swipeHandlers = useSheetSwipe({ sheetRef: dialogRef, enabled: dismissible, onDismiss: onClose })

  return (
    <dialog {...dialogProps} className={clsx(styles.sheet, className)} aria-labelledby={titleId}>
      <div className={clsx(styles.header, dismissible && styles.swipeable)} {...swipeHandlers}>
        <span className={styles.handle} aria-hidden="true" />
        <div className={styles.titleRow}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          {dismissible && (
            <IconButton className={styles.close} label={closeLabel} icon={<XMarkIcon />} onClick={onClose} />
          )}
        </div>
      </div>
      <div className={styles.content}>{children}</div>
    </dialog>
  )
}

export default BottomSheet
