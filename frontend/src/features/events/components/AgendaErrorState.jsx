import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import AgendaEmptyState from './AgendaEmptyState.jsx'

const AgendaErrorState = ({ errorKey, onRetry }) => {
  const { t } = useTranslation('events')

  return (
    <AgendaEmptyState
      title={t(errorKey)}
      action={
        <Button variant="default" onClick={onRetry}>
          {t('agenda.retry')}
        </Button>
      }
    />
  )
}

export default AgendaErrorState
