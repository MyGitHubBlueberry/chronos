import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Dialog from '../../../shared/ui/Dialog/Dialog.jsx'
import { DIALOG_SIZES } from '../../../shared/ui/Dialog/Dialog.constants.js'
import FormError from '../../../shared/ui/FormError/FormError.jsx'

const ConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel,
  pendingLabel,
  isPending = false,
  confirmDisabled = false,
  error,
  initialFocusRef,
  children,
}) => {
  const { t } = useTranslation('calendarSettings')
  const hasBody = Boolean(children || error)

  const handleConfirm = () => {
    if (!isPending) onConfirm()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={title}
      description={description}
      closeLabel={t('common.close')}
      dismissible={!isPending}
      size={DIALOG_SIZES.sm}
      initialFocusRef={initialFocusRef}
      actions={
        <>
          <Button variant="default" disabled={isPending} onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button
            variant="destructive"
            aria-disabled={confirmDisabled || undefined}
            aria-busy={isPending || undefined}
            onClick={handleConfirm}
          >
            {isPending ? pendingLabel : confirmLabel}
          </Button>
        </>
      }
    >
      {hasBody && (
        <>
          {children}
          <FormError>{error}</FormError>
        </>
      )}
    </Dialog>
  )
}

export default ConfirmDialog
