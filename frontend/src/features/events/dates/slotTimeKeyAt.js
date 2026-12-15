import { DAY_KEY_PAD_LENGTH, MINUTES_PER_DAY, MINUTES_PER_HOUR } from './dates.constants.js'

const pad = (value) => String(value).padStart(DAY_KEY_PAD_LENGTH, '0')

export const slotTimeKeyAt = (fractionOfDay, slotMinutes) => {
  const snapped = Math.floor((fractionOfDay * MINUTES_PER_DAY) / slotMinutes) * slotMinutes
  const minutes = Math.min(Math.max(snapped, 0), MINUTES_PER_DAY - slotMinutes)

  return `${pad(Math.floor(minutes / MINUTES_PER_HOUR))}:${pad(minutes % MINUTES_PER_HOUR)}`
}
