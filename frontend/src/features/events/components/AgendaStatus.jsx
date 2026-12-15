import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import hidden from './visuallyHidden.module.css'

const statusMessage = (t, { isLoading, errorKey, count }) => {
  if (isLoading) return t('agenda.loading')
  if (errorKey && count === 0) return t(errorKey)
  if (count === 0) return t('agenda.countNone')

  return t('agenda.count', { count })
}

const AgendaStatus = ({ isActive, announceKey, isLoading, errorKey, count }) => {
  const { t } = useTranslation('events')
  const message = statusMessage(t, { isLoading, errorKey, count })

  return (
    <div role="status" className={hidden.visuallyHidden}>
      {isActive && <span key={`${announceKey}|${message}`}>{message}</span>}
    </div>
  )
}

export default AgendaStatus
