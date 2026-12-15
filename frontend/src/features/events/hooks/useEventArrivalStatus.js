import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { EVENT_STATUS_KEYS } from '../forms/eventForm.constants.js'
import { EVENT_ARRIVAL_STATE_KEY, EVENT_ARRIVAL_SILENT_STATUS } from '../newEvent.constants.js'

export const useEventArrivalStatus = () => {
  const { t } = useTranslation('events')
  const location = useLocation()
  const navigate = useNavigate()
  const arrival = location.state?.[EVENT_ARRIVAL_STATE_KEY] ?? null
  const [seen, setSeen] = useState(null)
  const [status, setStatus] = useState(EVENT_ARRIVAL_SILENT_STATUS)

  if (arrival && arrival !== seen) {
    setSeen(arrival)
    setStatus((current) => ({
      id: current.id + 1,
      message: t(EVENT_STATUS_KEYS[arrival.kind], { title: isolate(arrival.title) }),
    }))
  }

  useEffect(() => {
    if (arrival) navigate(`${location.pathname}${location.search}`, { replace: true, state: null, preventScrollReset: true })
  }, [arrival, location.pathname, location.search, navigate])

  return status
}
