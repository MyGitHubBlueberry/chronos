import { useEffect, useMemo, useRef, useState } from 'react'
import SearchField from '../../../shared/ui/SearchField/SearchField.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import { CheckIcon, ICON_SIZES } from '../../../shared/ui/icons/index.js'
import { COUNTRY_OPTIONS, TIMEZONE_OPTIONS } from '../settingsLocaleData.js'
import styles from './SettingsOverlays.module.css'

const TimezoneCountryPicker = ({ open, timezone, country, onChangeTimezone, onChangeCountry, labels, error }) => {
  const [timezoneQuery, setTimezoneQuery] = useState('')
  const [countryQuery, setCountryQuery] = useState('')
  const timezoneListRef = useRef(null)
  const countryListRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    const id = requestAnimationFrame(() => {
      timezoneListRef.current?.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: 'center' })
      countryListRef.current?.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: 'center' })
    })
    return () => cancelAnimationFrame(id)
  }, [open])

  const filteredTimezones = useMemo(() => {
    const query = timezoneQuery.trim().toLowerCase()
    return query ? TIMEZONE_OPTIONS.filter((zone) => zone.toLowerCase().includes(query)) : TIMEZONE_OPTIONS
  }, [timezoneQuery])

  const filteredCountries = useMemo(() => {
    const query = countryQuery.trim().toLowerCase()
    return query ? COUNTRY_OPTIONS.filter((option) => option.name.toLowerCase().includes(query)) : COUNTRY_OPTIONS
  }, [countryQuery])

  return (
    <>
      <div className={styles.fieldGroup}>
        <span className={styles.fieldLabel}>{labels.timezoneLabel}</span>
        <SearchField
          label={labels.timezoneSearchLabel}
          clearLabel={labels.clear}
          value={timezoneQuery}
          onChange={(event) => setTimezoneQuery(event.target.value)}
          onClear={() => setTimezoneQuery('')}
        />
        <ul className={styles.optionList} ref={timezoneListRef}>
          {filteredTimezones.map((zone) => (
            <li key={zone}>
              <button
                type="button"
                className={styles.option}
                aria-pressed={zone === timezone}
                onClick={() => onChangeTimezone(zone)}
              >
                {zone}
                {zone === timezone && <CheckIcon size={ICON_SIZES.medium} className={styles.optionCheck} />}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.fieldGroup}>
        <span className={styles.fieldLabel}>{labels.countryLabel}</span>
        <SearchField
          label={labels.countrySearchLabel}
          clearLabel={labels.clear}
          value={countryQuery}
          onChange={(event) => setCountryQuery(event.target.value)}
          onClear={() => setCountryQuery('')}
        />
        <ul className={styles.optionList} ref={countryListRef}>
          {filteredCountries.map((option) => (
            <li key={option.code}>
              <button
                type="button"
                className={styles.option}
                aria-pressed={option.code === country}
                onClick={() => onChangeCountry(option.code)}
              >
                {option.name}
                {option.code === country && <CheckIcon size={ICON_SIZES.medium} className={styles.optionCheck} />}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <FormError>{error}</FormError>
    </>
  )
}

export default TimezoneCountryPicker
