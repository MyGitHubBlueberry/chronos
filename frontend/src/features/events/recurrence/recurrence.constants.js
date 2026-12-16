import { RECURRENCE_FREQUENCIES } from '../events.constants.js'

export const WEEKDAY_FORMATS = Object.freeze({
  long: 'weekdayLong',
  short: 'weekdayShort',
  seriesLong: 'weekdayUtc',
})

export const LONG_DATE_FORMAT = Object.freeze({ month: 'long', day: 'numeric', year: 'numeric' })

export const RECURRENCE_SUMMARY_KEYS = Object.freeze({
  frequency: Object.freeze({
    [RECURRENCE_FREQUENCIES.daily]: 'form.repeat.summary.frequency.daily',
    [RECURRENCE_FREQUENCIES.weekly]: 'form.repeat.summary.frequency.weekly',
    [RECURRENCE_FREQUENCIES.monthly]: 'form.repeat.summary.frequency.monthly',
    [RECURRENCE_FREQUENCIES.yearly]: 'form.repeat.summary.frequency.yearly',
  }),
  weekly: 'form.repeat.summary.on.weekly',
  monthlyDay: 'form.repeat.summary.on.monthlyDay',
  monthlyLastDay: 'form.repeat.summary.on.monthlyLastDay',
  monthlyOrdinal: 'form.repeat.summary.on.monthlyOrdinal',
  yearlyDate: 'form.repeat.summary.on.yearlyDate',
  yearlyOrdinal: 'form.repeat.summary.on.yearlyOrdinal',
  until: 'form.repeat.summary.end.until',
  count: 'form.repeat.summary.end.count',
  withDetail: 'form.repeat.summary.withDetail',
  withEnd: 'form.repeat.summary.withEnd',
})
