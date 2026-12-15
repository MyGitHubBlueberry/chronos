import { useEffect, useRef } from 'react'
import { useNavigation } from 'react-router'
import { NAVIGATION_IDLE_STATE } from '../../../app/routing/routing.constants.js'

export const useCanNavigateRef = () => {
  const canNavigateRef = useRef(false)
  const isIdle = useNavigation().state === NAVIGATION_IDLE_STATE

  useEffect(() => {
    canNavigateRef.current = isIdle

    return () => {
      canNavigateRef.current = false
    }
  }, [isIdle])

  return canNavigateRef
}
