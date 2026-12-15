import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import CalendarSection from './CalendarSection.jsx'
import CalendarsEmptyState from './CalendarsEmptyState.jsx'
import { CALENDARS_EMPTY_ACTION_LABEL_KEYS, CALENDARS_EMPTY_ACTIONS } from './CalendarsResults.constants.js'
import styles from './CalendarsResults.module.css'

const CalendarsResults = ({
  groups,
  emptyState,
  query,
  onToggleFavorite,
  onToggleHidden,
  onCreate,
  onClearFilters,
  onShowAll,
}) => {
  const { t } = useTranslation('calendar')

  if (emptyState) {
    const handlers = {
      [CALENDARS_EMPTY_ACTIONS.create]: onCreate,
      [CALENDARS_EMPTY_ACTIONS.clearFilters]: onClearFilters,
      [CALENDARS_EMPTY_ACTIONS.showAll]: onShowAll,
    }
    const isPrimary = emptyState.action === CALENDARS_EMPTY_ACTIONS.create

    return (
      <CalendarsEmptyState
        title={t(emptyState.titleKey, { query })}
        text={t(emptyState.textKey)}
        action={
          emptyState.action && (
            <Button variant={isPrimary ? 'primary' : 'default'} onClick={handlers[emptyState.action]}>
              {t(CALENDARS_EMPTY_ACTION_LABEL_KEYS[emptyState.action])}
            </Button>
          )
        }
      />
    )
  }

  const { favorites, others } = groups

  return (
    <div className={styles.results}>
      {favorites.length > 0 && (
        <CalendarSection
          title={t('sections.favorites')}
          calendars={favorites}
          onToggleFavorite={onToggleFavorite}
          onToggleHidden={onToggleHidden}
        />
      )}
      {others.length > 0 && (
        <CalendarSection
          title={favorites.length > 0 ? t('sections.others') : t('sections.all')}
          calendars={others}
          onToggleFavorite={onToggleFavorite}
          onToggleHidden={onToggleHidden}
        />
      )}
    </div>
  )
}

export default CalendarsResults
