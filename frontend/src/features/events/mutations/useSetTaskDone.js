import { useMutation, useQueryClient } from '@tanstack/react-query'
import { setTaskDone } from '../api.js'
import { eventKeys, eventMutationKeys } from '../queries/eventKeys.constants.js'
import { applyTaskDone } from './applyTaskDone.js'
import { invalidateCalendarEvents } from './invalidateCalendarEvents.js'

const isSameCalendar = (calendarId) => (mutation) => mutation.state.variables?.calendarId === calendarId

export const useSetTaskDone = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: eventMutationKeys.setTaskDone,
    mutationFn: ({ calendarId, eventId, isDone, occurrence }) => setTaskDone(calendarId, eventId, isDone, occurrence),
    onMutate: async ({ calendarId, eventKey, isDone }) => {
      await queryClient.cancelQueries({ queryKey: eventKeys.ranges(calendarId) })

      const snapshots = queryClient.getQueriesData({ queryKey: eventKeys.ranges(calendarId) })
      queryClient.setQueriesData({ queryKey: eventKeys.ranges(calendarId) }, (events) => applyTaskDone(events, eventKey, isDone))

      return { snapshots }
    },
    onError: (_error, _variables, context) => {
      context?.snapshots.forEach(([queryKey, data]) => queryClient.setQueryData(queryKey, data))
    },
    onSettled: (_data, _error, { calendarId }) => {
      const pendingInCalendar = queryClient.isMutating({
        mutationKey: eventMutationKeys.setTaskDone,
        predicate: isSameCalendar(calendarId),
      })

      if (pendingInCalendar === 1) invalidateCalendarEvents(queryClient, calendarId)
    },
  })
}
