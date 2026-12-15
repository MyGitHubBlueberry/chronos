import { COUNTRY_CODE_PATTERN } from './auth.constants.js'

export const deriveCountryCode = () => {
  try {
    const region = new Intl.Locale(navigator.language).maximize().region?.toUpperCase()
    return COUNTRY_CODE_PATTERN.test(region) ? region : undefined
  } catch {
    return undefined
  }
}
