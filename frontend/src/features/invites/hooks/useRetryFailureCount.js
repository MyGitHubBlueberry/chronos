import { useState } from 'react'

export const useRetryFailureCount = (isRetrying) => {
  const [previous, setPrevious] = useState(isRetrying)
  const [failures, setFailures] = useState(0)

  if (previous !== isRetrying) {
    setPrevious(isRetrying)
    if (!isRetrying) setFailures((count) => count + 1)
  }

  return failures
}
