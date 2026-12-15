import { useSearchParams } from 'react-router'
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
  const { date, category, type } = parseCalendarViewParams(searchParams, today)

  const setParams = (values, { replace }) =>
    setSearchParams((current) => withParams(current, values), { replace, preventScrollReset: true })

  const selectDay = (day) =>
    setParams({ [CALENDAR_VIEW_PARAMS.date]: toDayKey(day) }, { replace: isSameDay(startOfWeek(day), startOfWeek(date)) })

  const selectCategory = (categoryId) => setParams({ [CALENDAR_VIEW_PARAMS.category]: categoryId }, { replace: true })

  const clearFilters = () =>
    setParams({ [CALENDAR_VIEW_PARAMS.category]: null, [CALENDAR_VIEW_PARAMS.type]: null }, { replace: true })

  return { date, category, type, selectDay, selectCategory, clearFilters }
}
