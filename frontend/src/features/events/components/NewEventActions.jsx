import { Link as RouterLink } from 'react-router'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import styles from './NewEventActions.module.css'

const NewEventActions = ({ form, cancelTo }) => {
  const { t } = useTranslation('events')

  return (
    <div className={styles.actions}>
      <Button
        as={RouterLink}
        to={cancelTo}
        replace
        variant="default"
        aria-disabled={form.isPending || undefined}
        onClick={(clickEvent) => form.isPending && clickEvent.preventDefault()}
      >
        {t('form.cancel')}
      </Button>
      <Button type="submit" form={form.formId} aria-busy={form.isPending || undefined}>
        {form.submitLabel}
      </Button>
    </div>
  )
}

export default NewEventActions
