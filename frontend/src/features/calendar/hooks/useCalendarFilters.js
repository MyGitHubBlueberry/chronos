import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router'
import {
  CALENDAR_FILTERS,
  CALENDAR_TOGGLE_FILTERS,
  CALENDARS_FILTER_PARAM_ON,
  CALENDARS_FILTER_PARAMS,
} from '../calendar.constants.js'

const readFilters = (searchParams) => ({
  [CALENDAR_FILTERS.query]: searchParams.get(CALENDARS_FILTER_PARAMS[CALENDAR_FILTERS.query]) ?? '',
  ...Object.fromEntries(
    CALENDAR_TOGGLE_FILTERS.map((name) => [
      name,
      searchParams.get(CALENDARS_FILTER_PARAMS[name]) === CALENDARS_FILTER_PARAM_ON,
    ]),
  ),
})

const withParam = (searchParams, param, value) => {
  const next = new URLSearchParams(searchParams)

  if (value) {
    next.set(param, value)
  } else {
    next.delete(param)
  }

  return next
}

export const useCalendarFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const latestParamsRef = useRef(searchParams)
  const filters = readFilters(searchParams)

  useEffect(() => {
    latestParamsRef.current = searchParams
  }, [searchParams])

  const update = (getNext, { replace = false } = {}) => {
    const next = getNext(latestParamsRef.current)
    const isCommitted = next.toString() === searchParams.toString()

    latestParamsRef.current = next
    setSearchParams(next, { replace: replace || isCommitted })
  }

  const setQuery = (query) =>
    update((current) => withParam(current, CALENDARS_FILTER_PARAMS[CALENDAR_FILTERS.query], query), { replace: true })

  const toggleFilter = (name) =>
    update((current) => {
      const param = CALENDARS_FILTER_PARAMS[name]

      return withParam(current, param, current.get(param) === CALENDARS_FILTER_PARAM_ON ? null : CALENDARS_FILTER_PARAM_ON)
    })

  const setFilter = (name, isOn) =>
    update((current) => withParam(current, CALENDARS_FILTER_PARAMS[name], isOn ? CALENDARS_FILTER_PARAM_ON : null))

  const clearFilters = () =>
    update((current) => Object.values(CALENDARS_FILTER_PARAMS).reduce((next, param) => withParam(next, param, null), current))

  return { filters, setQuery, toggleFilter, setFilter, clearFilters }
}
