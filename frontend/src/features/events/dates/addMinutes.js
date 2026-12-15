import { MS_PER_MINUTE } from './dates.constants.js'

export const addMinutes = (date, minutes) => new Date(date.getTime() + minutes * MS_PER_MINUTE)
