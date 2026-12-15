import { useRef, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useSetTaskDone } from '../mutations/useSetTaskDone.js'
import { resolveIsRecurring } from '../recurrence/resolveIsRecurring.js'
import { warmRecurrenceLookup } from '../recurrence/warmRecurrenceLookup.js'
import { toEventErrorKey } from '../toEventErrorKey.js'

export const useTaskDoneToggle = (calendarId) => {
  const queryClient = useQueryClient()
  const setTaskDone = useSetTaskDone()
  const resolvingKeysRef = useRef(new Set())
  const [confirmation, setConfirmation] = useState(null)
  const [failure, setFailure] = useState(null)

  const fail = (event, error) => setFailure({ eventKey: event.key, errorKey: toEventErrorKey(error) })

  const commit = ({ event, isDone }) => {
    setTaskDone.mutateAsync({ calendarId, eventId: event.id, isDone }).catch((error) => fail(event, error))
  }

  const requestToggle = async (event, isDone) => {
    const resolvingKeys = resolvingKeysRef.current
    if (resolvingKeys.has(event.key)) return

    setFailure(null)
    resolvingKeys.add(event.key)

    try {
      const isRecurring = await resolveIsRecurring(queryClient, calendarId, event)

      if (isRecurring) {
        setConfirmation({ event, isDone })
      } else {
        commit({ event, isDone })
      }
    } catch (error) {
      fail(event, error)
    } finally {
      resolvingKeys.delete(event.key)
    }
  }

  const confirm = () => {
    if (confirmation) commit(confirmation)
    setConfirmation(null)
  }

  const cancel = () => setConfirmation(null)

  const prepare = (event) => warmRecurrenceLookup(queryClient, calendarId, event)

  const reset = () => setFailure(null)

  return { requestToggle, prepare, confirmation, confirm, cancel, failure, reset }
}
