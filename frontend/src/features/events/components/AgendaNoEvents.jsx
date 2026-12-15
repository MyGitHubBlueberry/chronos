import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import { EVENT_TYPE_PLURAL_KEYS } from '../events.constants.js'
import AgendaEmptyState from './AgendaEmptyState.jsx'

const emptyTextFor = (t, { isCategoryFiltered, type }) => {
  if (type) {
    const types = t(EVENT_TYPE_PLURAL_KEYS[type])

    return t(isCategoryFiltered ? 'agenda.emptyTypeCategoryText' : 'agenda.emptyTypeText', { types })
  }

  return t(isCategoryFiltered ? 'agenda.emptyFilteredText' : 'agenda.emptyText')
}

const AgendaNoEvents = ({ isCategoryFiltered, type, onShowAllCategories, onClearFilters }) => {
  const { t } = useTranslation('events')
  const isFiltered = isCategoryFiltered || Boolean(type)

  return (
    <AgendaEmptyState
      title={t('agenda.emptyTitle')}
      text={emptyTextFor(t, { isCategoryFiltered, type })}
      action={
        isFiltered && (
          <Button variant="default" onClick={type ? onClearFilters : onShowAllCategories}>
            {t(type ? 'agenda.clearFilters' : 'agenda.showAll')}
          </Button>
        )
      }
    />
  )
}

export default AgendaNoEvents
