import { useEffect, useState } from 'react'
import { LIVE_REGION_READY_DELAY_MS } from '../notifications.constants.js'

export const useLiveRegionReady = () => {
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), LIVE_REGION_READY_DELAY_MS)

    return () => clearTimeout(timer)
  }, [])

  return isReady
}
