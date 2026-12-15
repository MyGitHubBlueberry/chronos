import { CALENDAR_VIEW_PARAMS } from './events.constants.js'

export const NEW_EVENT_PARAMS = Object.freeze({
  ...CALENDAR_VIEW_PARAMS,
  time: 'time',
})

export const EVENT_ARRIVAL_STATE_KEY = 'eventArrival'

export const EVENT_ARRIVAL_SILENT_STATUS = Object.freeze({ id: 0, message: '' })
