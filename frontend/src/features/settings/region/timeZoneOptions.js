import { FALLBACK_TIME_ZONES, TIME_ZONE_INTL_KEY, TIME_ZONE_SEGMENT_SEPARATOR, UTC_TIME_ZONE } from '../region.constants.js'
import { toSearchKey } from './searchRegionOptions.js'

const readSupportedTimeZones = () => {
  try {
    const zones = Intl.supportedValuesOf(TIME_ZONE_INTL_KEY)
    return zones.length > 0 ? zones : FALLBACK_TIME_ZONES
  } catch {
    return FALLBACK_TIME_ZONES
  }
}

const withUtc = (zones) => (zones.includes(UTC_TIME_ZONE) ? zones : [UTC_TIME_ZONE, ...zones])

const SUPPORTED_TIME_ZONES = withUtc(readSupportedTimeZones())

export const toTimeZoneLabel = (zone) => zone.replaceAll(TIME_ZONE_SEGMENT_SEPARATOR, ' ')

const toTimeZoneOption = (zone) => {
  const label = toTimeZoneLabel(zone)

  return { value: zone, label, search: toSearchKey({ label }) }
}

const TIME_ZONE_OPTIONS = SUPPORTED_TIME_ZONES.map(toTimeZoneOption)

export const toTimeZoneOptions = (current) =>
  current && !SUPPORTED_TIME_ZONES.includes(current) ? [toTimeZoneOption(current), ...TIME_ZONE_OPTIONS] : TIME_ZONE_OPTIONS
