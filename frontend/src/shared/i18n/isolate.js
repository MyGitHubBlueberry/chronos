import {
  BIDI_FIRST_STRONG_ISOLATE,
  BIDI_ISOLATE_PATTERN,
  BIDI_LEFT_TO_RIGHT_ISOLATE,
  BIDI_POP_DIRECTIONAL_ISOLATE,
} from './i18n.constants.js'

export const isolate = (value) =>
  typeof value === 'string' && value !== ''
    ? `${BIDI_FIRST_STRONG_ISOLATE}${value}${BIDI_POP_DIRECTIONAL_ISOLATE}`
    : value

export const isolateLtr = (value) => `${BIDI_LEFT_TO_RIGHT_ISOLATE}${value}${BIDI_POP_DIRECTIONAL_ISOLATE}`

export const stripIsolates = (value) => value.replace(BIDI_ISOLATE_PATTERN, '')

export const isolateValues = (values) =>
  values && Object.fromEntries(Object.entries(values).map(([key, value]) => [key, isolate(value)]))
