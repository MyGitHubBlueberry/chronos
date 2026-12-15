import { TIMEZONE_FORMAT, TIMEZONE_PROBE_LOCALE } from './registerDefaults.constants.js'

const isValidTimezone = (value) => {
  if (typeof value !== 'string' || !TIMEZONE_FORMAT.test(value)) return false
  try {
    new Intl.DateTimeFormat(TIMEZONE_PROBE_LOCALE, { timeZone: value })
    return true
  } catch {
    return false
  }
}

export const deriveTimezone = () => {
  try {
    const { timeZone } = Intl.DateTimeFormat().resolvedOptions()
    return isValidTimezone(timeZone) ? timeZone : undefined
  } catch {
    return undefined
  }
}
