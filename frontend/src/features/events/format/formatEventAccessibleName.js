import { EVENT_TYPE_LABEL_KEYS } from '../events.constants.js'
import { formatEventTimeParts } from './formatEventTimeParts.js'

export const formatEventAccessibleName = (event, { category, isRecurring }, t) =>
  [
    event.title,
    t(EVENT_TYPE_LABEL_KEYS[event.type]),
    ...formatEventTimeParts(event, t),
    isRecurring && t('card.repeats'),
    category?.title,
    event.isDone && t('timeline.done'),
  ]
    .filter(Boolean)
    .join(t('card.listSeparator'))
