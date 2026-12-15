import { useId } from 'react'
import clsx from 'clsx'
import IconButton from '../IconButton/IconButton.jsx'
import { XMarkIcon } from '../icons/index.js'
import { DIALOG_SIZES } from './Dialog.constants.js'
import useModalDialog from './useModalDialog.js'
import styles from './Dialog.module.css'

const Dialog = ({
  open,
  onClose,
  title,
  description,
  children,
  actions,
  closeLabel,
  dismissible = true,
  size = DIALOG_SIZES.md,
  initialFocusRef,
  className,
}) => {
  const titleId = useId()
  const descriptionId = useId()
  const { dialogProps } = useModalDialog({ open, onClose, dismissible, initialFocusRef })

  return (
    <dialog
      {...dialogProps}
      className={clsx(styles.dialog, styles[size], className)}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
    >
      <div className={clsx(styles.panel, actions && styles.withActions)}>
        <div className={styles.header}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          {dismissible && (
            <IconButton className={styles.close} label={closeLabel} icon={<XMarkIcon />} onClick={onClose} />
          )}
        </div>
        {description && (
          <p id={descriptionId} className={styles.description}>
            {description}
          </p>
        )}
        {children && <div className={styles.body}>{children}</div>}
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </dialog>
  )
}

export default Dialog
