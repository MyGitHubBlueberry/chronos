import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Dialog from '../../../shared/ui/Dialog/Dialog.jsx'
import { useEventForm } from '../hooks/useEventForm.js'
import EventForm from './EventForm.jsx'

const EventFormDialog = ({
  open,
  kind,
  initialValues,
  event,
  isRecurring,
  recurrence,
  calendarId,
  categories,
  sessionUserId,
  onClose,
  onSaved,
}) => {
  const { t } = useTranslation('events')
  const { form, formRef, titleRef, formErrorRef } = useEventForm({
    kind,
    initialValues,
    event,
    isRecurring,
    recurrence,
    calendarId,
    categories,
    sessionUserId,
    onClose,
    onSaved,
  })

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={form.heading}
      closeLabel={t('form.close')}
      dismissible={!form.isPending}
      initialFocusRef={titleRef}
      actions={
        <>
          <Button variant="default" disabled={form.isPending} onClick={onClose}>
            {t('form.cancel')}
          </Button>
          <Button
            type="submit"
            form={form.formId}
            aria-disabled={!form.isDirty || undefined}
            aria-busy={form.isPending || undefined}
          >
            {form.submitLabel}
          </Button>
        </>
      }
    >
      <EventForm
        form={form}
        formRef={formRef}
        titleRef={titleRef}
        formErrorRef={formErrorRef}
        categories={categories}
      />
    </Dialog>
  )
}

export default EventFormDialog
