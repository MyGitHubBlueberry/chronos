import { useState } from 'react'
import { NavigationType, useNavigationType } from 'react-router'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Chip from '../../../shared/ui/Chip/Chip.jsx'
import IconButton from '../../../shared/ui/IconButton/IconButton.jsx'
import { ICON_BUTTON_VARIANTS } from '../../../shared/ui/IconButton/IconButton.constants.js'
import SearchField from '../../../shared/ui/SearchField/SearchField.jsx'
import { CALENDARS_TOOLBAR_TOGGLES } from './CalendarsToolbar.constants.js'
import styles from './CalendarsToolbar.module.css'

const CalendarsToolbar = ({ filters, searchRef, onQueryChange, onToggleFilter }) => {
  const { t } = useTranslation('calendar')
  const navigationType = useNavigationType()
  const [draft, setDraft] = useState(filters.query)
  const [syncedQuery, setSyncedQuery] = useState(filters.query)

  if (filters.query !== syncedQuery) {
    setSyncedQuery(filters.query)

    if (navigationType !== NavigationType.Replace) {
      setDraft(filters.query)
    }
  }

  const handleSearchChange = (event) => {
    setDraft(event.target.value)
    onQueryChange(event.target.value)
  }

  return (
    <div className={styles.toolbar}>
      <SearchField
        ref={searchRef}
        className={styles.search}
        label={t('toolbar.searchLabel')}
        placeholder={t('toolbar.searchPlaceholder')}
        clearLabel={t('toolbar.clearSearch')}
        autoComplete="off"
        enterKeyHint="search"
        value={draft}
        onChange={handleSearchChange}
      />
      <div role="group" aria-label={t('toolbar.label')} className={styles.toggles}>
        {CALENDARS_TOOLBAR_TOGGLES.map(({ name, labelKey, Icon, PressedIcon }) => {
          const ToggleIcon = (filters[name] && PressedIcon) || Icon

          return (
            <IconButton
              key={name}
              variant={ICON_BUTTON_VARIANTS.filled}
              label={t(labelKey)}
              pressed={filters[name]}
              icon={<ToggleIcon />}
              onClick={() => onToggleFilter(name)}
            />
          )
        })}
      </div>
      <div role="group" aria-label={t('toolbar.label')} className={styles.chips}>
        {CALENDARS_TOOLBAR_TOGGLES.map(({ name, chipLabelKey }) => (
          <Chip key={name} selected={filters[name]} onClick={() => onToggleFilter(name)}>
            {t(chipLabelKey)}
          </Chip>
        ))}
      </div>
    </div>
  )
}

export default CalendarsToolbar
