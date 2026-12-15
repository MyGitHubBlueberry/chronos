import { I18N_LOCALE } from '../../../shared/i18n/i18n.constants.js'
import { COUNTRY_CODES } from '../region.constants.js'
import { toSearchKey } from './searchRegionOptions.js'

const createRegionNames = () => {
  try {
    return new Intl.DisplayNames([I18N_LOCALE], { type: 'region' })
  } catch {
    return null
  }
}

const regionNames = createRegionNames()

export const toCountryName = (code) => {
  try {
    return regionNames?.of(code) ?? code
  } catch {
    return code
  }
}

const toCountryOption = (code) => {
  const label = toCountryName(code)

  return { value: code, label, search: toSearchKey({ label, code }) }
}

const byLabel = (first, second) => first.label.localeCompare(second.label, I18N_LOCALE)

const COUNTRY_OPTIONS = COUNTRY_CODES.map(toCountryOption).sort(byLabel)

export const toCountryOptions = (current) =>
  current && !COUNTRY_CODES.includes(current) ? [toCountryOption(current), ...COUNTRY_OPTIONS] : COUNTRY_OPTIONS
