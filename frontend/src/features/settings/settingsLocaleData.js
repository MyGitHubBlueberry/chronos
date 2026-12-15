const FALLBACK_COUNTRY_CODES = [
  'US', 'GB', 'CA', 'AU', 'DE', 'FR', 'ES', 'IT', 'NL', 'SE',
  'NO', 'DK', 'FI', 'PL', 'UA', 'RO', 'PT', 'IE', 'CH', 'AT',
  'BE', 'CZ', 'GR', 'HU', 'BR', 'MX', 'AR', 'JP', 'KR', 'CN',
  'IN', 'ID', 'TR', 'ZA', 'NG', 'EG', 'SA', 'AE', 'IL', 'NZ',
]

export const LANGUAGE_OPTIONS = [{ code: 'en', name: 'English' }]

const regionNamesEn = (() => {
  try {
    return new Intl.DisplayNames(['en'], { type: 'region' })
  } catch {
    return null
  }
})()

export const regionDisplayName = (code) => (code && regionNamesEn?.of(code)) || code

export const TIMEZONE_OPTIONS = (() => {
  try {
    return Intl.supportedValuesOf('timeZone')
  } catch {
    return [Intl.DateTimeFormat().resolvedOptions().timeZone]
  }
})()

export const COUNTRY_OPTIONS = FALLBACK_COUNTRY_CODES
  .map((code) => ({ code, name: regionDisplayName(code) }))
  .sort((a, b) => a.name.localeCompare(b.name))
