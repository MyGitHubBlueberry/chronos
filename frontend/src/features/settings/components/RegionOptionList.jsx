import { useDeferredValue, useId, useMemo, useState } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import SearchField from '../../../shared/ui/SearchField/SearchField.jsx'
import { searchRegionOptions } from '../region/searchRegionOptions.js'
import RegionOption from './RegionOption.jsx'
import styles from './RegionOptionList.module.css'

const RegionOptionList = ({ listRef, label, searchLabel, name, options, value, error, onChange }) => {
  const { t } = useTranslation('settings')
  const labelId = useId()
  const errorId = useId()
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const matches = useMemo(() => searchRegionOptions(options, deferredQuery), [options, deferredQuery])

  const handleOptionChange = (event) => onChange(event.target.value)

  const handleSearchKeyDown = (event) => {
    if (event.key !== 'Enter') return

    event.preventDefault()

    const [topMatch] = query.trim() ? searchRegionOptions(options, query) : []

    if (!topMatch) return

    onChange(topMatch.value)
    listRef.current?.querySelector(`input[value="${CSS.escape(topMatch.value)}"]`)?.focus()
  }

  return (
    <div className={styles.group} data-region-field={name}>
      <span id={labelId} className={styles.legend}>
        {label}
      </span>
      <SearchField
        label={searchLabel}
        placeholder={searchLabel}
        clearLabel={t('region.clearSearch')}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onClear={() => setQuery('')}
        onKeyDown={handleSearchKeyDown}
        autoComplete="off"
      />
      <div
        ref={listRef}
        role="radiogroup"
        aria-labelledby={labelId}
        aria-describedby={error ? errorId : undefined}
        aria-invalid={error ? true : undefined}
        className={styles.list}
        hidden={matches.length === 0}
      >
        <ul role="presentation" className={styles.options}>
          {matches.map((option) => (
            <RegionOption
              key={option.value}
              name={name}
              value={option.value}
              label={option.label}
              checked={option.value === value}
              onChange={handleOptionChange}
            />
          ))}
        </ul>
      </div>
      {matches.length === 0 && <p className={styles.empty}>{t('region.noMatches')}</p>}
      <FormError id={errorId}>{error}</FormError>
    </div>
  )
}

export default RegionOptionList
