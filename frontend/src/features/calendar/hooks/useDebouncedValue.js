import { useEffect, useState } from 'react'

export const useDebouncedValue = (value, delayMs) => {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timeoutId = setTimeout(() => setDebounced(value), delayMs)

    return () => clearTimeout(timeoutId)
  }, [value, delayMs])

  return debounced
}
