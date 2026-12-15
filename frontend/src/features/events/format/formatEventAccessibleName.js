import { isSameDay } from '../dates/isSameDay.js'
import { lastMomentOf } from '../dates/lastMomentOf.js'
import { EVENT_TYPE_LABEL_KEYS } from '../events.constants.js'
import { dateFormatters } from './dateFormatters.js'
import { formatEventTimeParts } from './formatEventTimeParts.js'

const singleDayLabel = (event) =>
  isSameDay(event.start, lastMomentOf(event)) ? dateFormatters.dayFull.format(event.start) : null

export const formatEventAccessibleName = (event, { category, isRecurring, includeDate = false }, t) =>
  [
    event.title,
    t(EVENT_TYPE_LABEL_KEYS[event.type]),
    ...formatEventTimeParts(event, t),
    includeDate && singleDayLabel(event),
    isRecurring && t('card.repeats'),
    category?.title,
    event.isDone && t('timeline.done'),
  ]
    .filter(Boolean)
    .join(t('card.listSeparator'))
