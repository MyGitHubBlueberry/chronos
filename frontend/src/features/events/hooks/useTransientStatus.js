import { useEffect, useState } from 'react'
import { EVENT_STATUS_CLEAR_DELAY_MS } from '../forms/eventForm.constants.js'

export const useTransientStatus = (status) => {
  const [clearedId, setClearedId] = useState(0)

  useEffect(() => {
    if (!status.message) return undefined

    const timer = setTimeout(() => setClearedId(status.id), EVENT_STATUS_CLEAR_DELAY_MS)

    return () => clearTimeout(timer)
  }, [status.id, status.message])

  return status.id === clearedId ? '' : status.message
}
