import { useQueryClient } from '@tanstack/react-query'
import { updateCalendarPreferences } from '../api.js'
import { applyPreferencesPatch, pickPreferences } from './applyPreferencesPatch.js'
import { CALENDAR_PREFERENCES_SCOPE_PREFIX, calendarKeys, calendarMutationKeys } from './calendarKeys.constants.js'

const updateCalendar = (list, id, update) => list?.map((calendar) => (calendar.id === id ? update(calendar) : calendar))

export const useUpdateCalendarPreferences = () => {
  const queryClient = useQueryClient()

  const patchCachedCalendar = (id, patch) =>
    queryClient.setQueryData(calendarKeys.list, (list) =>
      updateCalendar(list, id, (calendar) => applyPreferencesPatch(calendar, patch)),
    )

  const mutationOptions = {
    mutationKey: calendarMutationKeys.updatePreferences,
    mutationFn: ({ id, patch }) => updateCalendarPreferences(id, patch),
    onMutate: async ({ id, patch }) => {
      await queryClient.cancelQueries({ queryKey: calendarKeys.list })

      const previous = queryClient.getQueryData(calendarKeys.list)?.find((calendar) => calendar.id === id)

      patchCachedCalendar(id, patch)

      return { rollback: previous ? pickPreferences(previous, Object.keys(patch)) : null }
    },
    onError: (_error, { id }, context) => {
      if (context?.rollback) patchCachedCalendar(id, context.rollback)
    },
    onSettled: () => {
      const isLastPending = queryClient.isMutating({ mutationKey: calendarMutationKeys.updatePreferences }) === 1

      return isLastPending ? queryClient.invalidateQueries({ queryKey: calendarKeys.list }) : undefined
    },
  }

  return (variables) =>
    queryClient
      .getMutationCache()
      .build(queryClient, { ...mutationOptions, scope: { id: `${CALENDAR_PREFERENCES_SCOPE_PREFIX}${variables.id}` } })
      .execute(variables)
}
