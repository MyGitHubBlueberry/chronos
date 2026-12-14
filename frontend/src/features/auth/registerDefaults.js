const FALLBACK_COUNTRY_CODE = 'US'

const deriveTimezone = () => Intl.DateTimeFormat().resolvedOptions().timeZone

const deriveCountryCode = () => {
  try {
    return new Intl.Locale(navigator.language).maximize().region || FALLBACK_COUNTRY_CODE
  } catch {
    return FALLBACK_COUNTRY_CODE
  }
}

export const withRegistrationDefaults = ({ login, ...rest }) => ({
  ...rest,
  login,
  display_name: login,
  timezone: deriveTimezone(),
  country_code: deriveCountryCode(),
})
