import { DAY_KEY_PAD_LENGTH } from './dates.constants.js'

const pad = (value) => String(value).padStart(DAY_KEY_PAD_LENGTH, '0')

export const toTimeKey = (date) => `${pad(date.getHours())}:${pad(date.getMinutes())}`
