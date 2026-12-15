import { EVENT_OPENER_ATTRIBUTE } from '../calendarView.constants.js'
import { EVENT_ID_ATTRIBUTE, EVENT_KEY_ATTRIBUTE } from '../forms/eventForm.constants.js'

export const eventKeySelector = (key) => (key ? `[${EVENT_KEY_ATTRIBUTE}="${CSS.escape(key)}"]` : null)

export const eventOpenerSelector = (key) => (key ? `[${EVENT_OPENER_ATTRIBUTE}]${eventKeySelector(key)}` : null)

export const eventIdSelector = (id) => (id ? `[${EVENT_ID_ATTRIBUTE}="${CSS.escape(id)}"]` : null)
