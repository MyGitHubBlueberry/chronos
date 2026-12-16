import { WHOLE_NUMBER_PATTERN } from './repeat.constants.js'

export const parseWholeNumber = (value) => (WHOLE_NUMBER_PATTERN.test(value.trim()) ? Number(value.trim()) : null)
