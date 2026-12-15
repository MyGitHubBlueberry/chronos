import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import BottomSheet from '../BottomSheet/BottomSheet.jsx'
import Dialog from '../Dialog/Dialog.jsx'
import { RESPONSIVE_OVERLAY_DESKTOP_QUERY } from './ResponsiveOverlay.constants.js'
import styles from './ResponsiveOverlay.module.css'

const ResponsiveOverlay = ({
  open,
  onClose,
  title,
  description,
  children,
  actions,
  closeLabel,
  dismissible = true,
  size,
  initialFocusRef,
  className,
}) => {
  const isDesktop = useMediaQuery(RESPONSIVE_OVERLAY_DESKTOP_QUERY)

  if (isDesktop) {
    return (
      <Dialog
        open={open}
        onClose={onClose}
        title={title}
        description={description}
        actions={actions}
        closeLabel={closeLabel}
        dismissible={dismissible}
        size={size}
        initialFocusRef={initialFocusRef}
        className={className}
      >
        {children}
      </Dialog>
    )
  }

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title={title}
      closeLabel={closeLabel}
      dismissible={dismissible}
      initialFocusRef={initialFocusRef}
      className={className}
    >
      {description && <p className={styles.description}>{description}</p>}
      {children && <div className={styles.body}>{children}</div>}
      {actions && <div className={styles.actions}>{actions}</div>}
    </BottomSheet>
  )
}

export default ResponsiveOverlay
