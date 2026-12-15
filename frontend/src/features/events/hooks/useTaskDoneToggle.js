import { useRef, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { RECURRENCE_SCOPES } from '../events.constants.js'
import { useSetTaskDone } from '../mutations/useSetTaskDone.js'
import { resolveIsRecurring } from '../recurrence/resolveIsRecurring.js'
import { warmRecurrenceLookup } from '../recurrence/warmRecurrenceLookup.js'
import { toEventErrorKey } from '../toEventErrorKey.js'

export const useTaskDoneToggle = (calendarId) => {
  const queryClient = useQueryClient()
  const setTaskDone = useSetTaskDone()
  const resolvingKeysRef = useRef(new Set())
  const [failure, setFailure] = useState(null)

  const fail = (event, error) => setFailure({ eventKey: event.key, errorKey: toEventErrorKey(error) })

  const commit = ({ event, isDone, isRecurring }) => {
    const occurrence = isRecurring ? { scope: RECURRENCE_SCOPES.this, occurrenceStart: event.occurrenceStart } : undefined

    setTaskDone
      .mutateAsync({ calendarId, eventId: event.id, eventKey: event.key, isDone, occurrence })
      .catch((error) => fail(event, error))
  }

  const requestToggle = async (event, isDone) => {
    const resolvingKeys = resolvingKeysRef.current
    if (resolvingKeys.has(event.key)) return

    setFailure(null)
    resolvingKeys.add(event.key)

    try {
      const isRecurring = await resolveIsRecurring(queryClient, calendarId, event)

      commit({ event, isDone, isRecurring })
    } catch (error) {
      fail(event, error)
    } finally {
      resolvingKeys.delete(event.key)
    }
  }

  const prepare = (event) => warmRecurrenceLookup(queryClient, calendarId, event)

  const reset = () => setFailure(null)

  return { requestToggle, prepare, failure, reset }
}
