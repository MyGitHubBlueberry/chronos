import { deriveCountryCode } from '../auth/deriveCountryCode.js'
import { deriveTimezone } from '../auth/deriveTimezone.js'
import { UTC_TIME_ZONE } from '../settings/region.constants.js'
import { REGION_FIELDS } from '../settings/settings.constants.js'

export const toRegionDraft = ({ timezone, country_code: countryCode }) => ({
  [REGION_FIELDS.timezone]: timezone || deriveTimezone() || UTC_TIME_ZONE,
  [REGION_FIELDS.countryCode]: countryCode?.toUpperCase() || deriveCountryCode(),
})
