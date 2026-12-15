import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import AgendaEmptyState from './AgendaEmptyState.jsx'

const AgendaErrorState = ({ errorKey, onRetry, plain = false }) => {
  const { t } = useTranslation('events')

  return (
    <AgendaEmptyState
      title={t(errorKey)}
      plain={plain}
      action={
        <Button variant="default" onClick={onRetry}>
          {t('agenda.retry')}
        </Button>
      }
    />
  )
}

export default AgendaErrorState
