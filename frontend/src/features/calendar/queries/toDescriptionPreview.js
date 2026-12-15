import { CALENDAR_DESCRIPTION_LINE_BREAK_PATTERN } from '../calendar.constants.js'

export const toDescriptionPreview = (description) =>
  (description ?? '')
    .split(CALENDAR_DESCRIPTION_LINE_BREAK_PATTERN)
    .filter((line) => line.trim())
    .join('\n')
