import { useSearchParams } from 'react-router'
import { DEFAULT_CALENDAR_VIEW_MODE } from '../calendarView.constants.js'
import { isSameDay } from '../dates/isSameDay.js'
import { startOfWeek } from '../dates/startOfWeek.js'
import { toDayKey } from '../dates/toDayKey.js'
import { CALENDAR_VIEW_PARAMS } from '../events.constants.js'
import { parseCalendarViewParams } from '../loaders/parseCalendarViewParams.js'

const withParams = (searchParams, values) => {
  const next = new URLSearchParams(searchParams)

  Object.entries(values).forEach(([param, value]) => {
    if (value) {
      next.set(param, value)
    } else {
      next.delete(param)
    }
  })

  return next
}

export const useCalendarViewParams = (today) => {
  const [searchParams, setSearchParams] = useSearchParams()
  const { date, category, type, view } = parseCalendarViewParams(searchParams, today)

  const setParams = (values, { replace }) =>
    setSearchParams((current) => withParams(current, values), { replace, preventScrollReset: true })

  const selectDay = (day, { replace = isSameDay(startOfWeek(day), startOfWeek(date)), withoutFilters = false } = {}) =>
    setParams(
      {
        [CALENDAR_VIEW_PARAMS.date]: toDayKey(day),
        ...(withoutFilters && { [CALENDAR_VIEW_PARAMS.category]: null, [CALENDAR_VIEW_PARAMS.type]: null }),
      },
      { replace },
    )

  const selectCategory = (categoryId) => setParams({ [CALENDAR_VIEW_PARAMS.category]: categoryId }, { replace: true })

  const clearFilters = () =>
    setParams({ [CALENDAR_VIEW_PARAMS.category]: null, [CALENDAR_VIEW_PARAMS.type]: null }, { replace: true })

  const toViewParam = (mode) => (mode === DEFAULT_CALENDAR_VIEW_MODE ? null : mode)

  const selectView = (mode) => setParams({ [CALENDAR_VIEW_PARAMS.view]: toViewParam(mode) }, { replace: true })

  const showDate = (day, mode) =>
    setParams({ [CALENDAR_VIEW_PARAMS.date]: toDayKey(day), [CALENDAR_VIEW_PARAMS.view]: toViewParam(mode) }, { replace: false })

  return { date, category, type, view, selectDay, selectCategory, clearFilters, selectView, showDate }
}
