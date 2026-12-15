import { useEffect, useEffectEvent, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { CALENDARS_LOCATION_NOTICE_DELAY_MS, CALENDARS_LOCATION_NOTICE_KEY } from '../calendar.constants.js'

export const useLocationNotice = ({ titleRef, onNotice }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const [arrival] = useState(() => location.state?.[CALENDARS_LOCATION_NOTICE_KEY] ?? null)

  const arrive = useEffectEvent(() => {
    titleRef.current?.focus()
    navigate(`${location.pathname}${location.search}`, { replace: true, state: null })
  })

  const announce = useEffectEvent(() => onNotice(arrival))

  useEffect(() => {
    if (!arrival) return undefined

    arrive()

    const timer = setTimeout(announce, CALENDARS_LOCATION_NOTICE_DELAY_MS)

    return () => clearTimeout(timer)
  }, [arrival])
}
