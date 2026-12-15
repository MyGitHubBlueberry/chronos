import { deriveCountryCode } from './deriveCountryCode.js'
import { deriveTimezone } from './deriveTimezone.js'

export const withRegistrationDefaults = ({ login, ...rest }) => {
  const timezone = deriveTimezone()
  const countryCode = deriveCountryCode()

  return {
    ...rest,
    login,
    display_name: login,
    ...(timezone && { timezone }),
    ...(countryCode && { country_code: countryCode }),
  }
}
