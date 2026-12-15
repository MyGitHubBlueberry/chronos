import { DAY_KEY_PAD_LENGTH, YEAR_KEY_PAD_LENGTH } from './dates.constants.js'

const pad = (value, length) => String(value).padStart(length, '0')

export const toDayKey = (date) =>
  [
    pad(date.getFullYear(), YEAR_KEY_PAD_LENGTH),
    pad(date.getMonth() + 1, DAY_KEY_PAD_LENGTH),
    pad(date.getDate(), DAY_KEY_PAD_LENGTH),
  ].join('-')
