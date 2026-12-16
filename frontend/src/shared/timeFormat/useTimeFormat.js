import { useSyncExternalStore } from 'react'
import { getSnapshot, setPreference, subscribe } from './timeFormatStore.js'

export const useTimeFormat = () => {
  const { preference, hourCycle } = useSyncExternalStore(subscribe, getSnapshot)
  return { preference, hourCycle, setPreference }
}
