import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Dialog from '../../../shared/ui/Dialog/Dialog.jsx'
import { DIALOG_SIZES } from '../../../shared/ui/Dialog/Dialog.constants.js'

const RecurringTaskDoneDialog = ({ confirmation, onConfirm, onCancel }) => {
  const { t } = useTranslation('events')
  const copyKey = confirmation?.isDone === false ? 'recurringUndone' : 'recurringDone'

  return (
    <Dialog
      open={Boolean(confirmation)}
      onClose={onCancel}
      size={DIALOG_SIZES.sm}
      title={t(`${copyKey}.title`)}
      description={t(`${copyKey}.text`, { title: isolate(confirmation?.event.title ?? '') })}
      closeLabel={t('recurringDone.close')}
      actions={
        <>
          <Button variant="default" onClick={onCancel}>
            {t('recurringDone.cancel')}
          </Button>
          <Button variant="primary" onClick={onConfirm}>
            {t(`${copyKey}.confirm`)}
          </Button>
        </>
      }
    />
  )
}

export default RecurringTaskDoneDialog
