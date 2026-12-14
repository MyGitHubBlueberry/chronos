import { useSyncExternalStore } from 'react'
import { getSnapshot, setPreference, subscribe } from './themeStore.js'

export const useTheme = () => {
  const { preference, resolvedTheme } = useSyncExternalStore(subscribe, getSnapshot)
  return { preference, resolvedTheme, setPreference }
}
