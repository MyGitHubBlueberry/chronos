import { useId } from 'react'
import clsx from 'clsx'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import IconButton from '../../../shared/ui/IconButton/IconButton.jsx'
import SearchField from '../../../shared/ui/SearchField/SearchField.jsx'
import { SearchIcon } from '../../../shared/ui/icons/index.js'
import { useEventSearchPanel } from '../hooks/useEventSearchPanel.js'
import { EVENT_SEARCH_INPUT_ATTRIBUTES } from '../search/eventSearch.constants.js'
import EventSearchAnnouncer from './EventSearchAnnouncer.jsx'
import EventSearchPanel from './EventSearchPanel.jsx'
import styles from './EventSearchView.module.css'

const EventSearchView = ({
  query,
  search,
  displayContext,
  isOpen,
  className,
  expanded,
  onOpenChange,
  onQueryChange,
  onOpenEvent,
}) => {
  const { t } = useTranslation('events')
  const panelId = useId()
  const hintId = useId()
  const {
    isWide,
    isExpanded,
    rootRef,
    inputRef,
    triggerRef,
    panelRef,
    dialogProps,
    open,
    expand,
    collapse,
    handleBlur,
    handleQueryChange,
    handleInputKeyDown,
    handlePanelKeyDown,
    selectEvent,
  } = useEventSearchPanel({ query, isOpen, onOpenChange, onQueryChange, onOpenEvent })
  const isPanelShown = isWide ? isOpen : isExpanded

  const field = (
    <SearchField
      ref={inputRef}
      className={styles.field}
      label={t('search.label')}
      placeholder={t('search.placeholder')}
      clearLabel={t('search.clear')}
      value={query}
      aria-controls={isPanelShown ? panelId : undefined}
      aria-describedby={hintId}
      {...EVENT_SEARCH_INPUT_ATTRIBUTES}
      onChange={handleQueryChange}
      onClick={open}
      onKeyDown={handleInputKeyDown}
    />
  )

  const panel = isPanelShown && (
    <EventSearchPanel
      ref={panelRef}
      id={panelId}
      search={search}
      displayContext={displayContext}
      onKeyDown={handlePanelKeyDown}
      onSelect={selectEvent}
    />
  )

  const assistive = (
    <>
      <span id={hintId} hidden>
        {t('search.keyboardHint')}
      </span>
      <EventSearchAnnouncer search={search} isActive={isPanelShown} />
    </>
  )

  return (
    <div ref={rootRef} className={clsx(styles.search, expanded && styles.expanded, className)} onBlur={handleBlur}>
      {isWide ? (
        <>
          {field}
          {panel}
          {assistive}
        </>
      ) : (
        <>
          <IconButton
            ref={triggerRef}
            label={t('search.open')}
            icon={<SearchIcon />}
            aria-haspopup="dialog"
            aria-expanded={isExpanded}
            onClick={expand}
          />
          <dialog {...dialogProps} aria-label={t('search.label')} className={styles.sheet}>
            <div className={styles.bar}>
              {field}
              <button type="button" className={styles.cancel} onClick={collapse}>
                {t('search.cancel')}
              </button>
            </div>
            {panel}
            {assistive}
          </dialog>
        </>
      )}
    </div>
  )
}

export default EventSearchView
