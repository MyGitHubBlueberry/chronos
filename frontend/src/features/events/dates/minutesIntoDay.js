import { MINUTES_PER_HOUR } from './dates.constants.js'

export const minutesIntoDay = (date) => date.getHours() * MINUTES_PER_HOUR + date.getMinutes()
