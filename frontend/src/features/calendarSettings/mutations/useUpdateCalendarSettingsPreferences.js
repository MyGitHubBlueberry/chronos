import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateCalendarPreferences } from '../../calendar/api.js'
import { calendarKeys } from '../../calendar/queries/calendarKeys.constants.js'
import { eventKeys } from '../../events/queries/eventKeys.constants.js'
import { LAST_PENDING_MUTATION_COUNT, PREFERENCES_SCOPE } from '../calendarSettings.constants.js'
import { applyPreferencesToViewModel, pickPreferencesPatch } from '../queries/applyPreferencesToViewModel.js'
import { calendarSettingsMutationKeys } from '../queries/calendarSettingsKeys.constants.js'
import { patchCalendarCaches } from '../queries/patchCalendarCaches.js'
import { toPreferencesPayload } from '../viewModels/toPreferencesPayload.js'

export const useUpdateCalendarSettingsPreferences = () => {
  const queryClient = useQueryClient()

  const findCachedCalendar = (calendarId) =>
    queryClient.getQueryData(eventKeys.calendar(calendarId)) ??
    queryClient.getQueryData(calendarKeys.list)?.find((calendar) => calendar.id === calendarId)

  const applyPatch = (calendarId, patch) =>
    patchCalendarCaches(queryClient, calendarId, (calendar) => applyPreferencesToViewModel(calendar, patch))

  return useMutation({
    mutationKey: calendarSettingsMutationKeys.updatePreferences,
    scope: PREFERENCES_SCOPE,
    mutationFn: ({ calendarId, patch }) => updateCalendarPreferences(calendarId, toPreferencesPayload(patch)),
    onMutate: async ({ calendarId, patch }) => {
      await Promise.all([
        queryClient.cancelQueries({ queryKey: eventKeys.calendar(calendarId) }),
        queryClient.cancelQueries({ queryKey: calendarKeys.list }),
      ])

      const previous = findCachedCalendar(calendarId)

      applyPatch(calendarId, patch)

      return { rollback: previous ? pickPreferencesPatch(previous, patch) : null }
    },
    onError: (_error, { calendarId }, context) => {
      if (context?.rollback) applyPatch(calendarId, context.rollback)
    },
    onSettled: (_data, _error, { calendarId }) => {
      const isLastPending = queryClient.isMutating({ mutationKey: calendarSettingsMutationKeys.updatePreferences }) ===
        LAST_PENDING_MUTATION_COUNT
      if (!isLastPending) return undefined

      return Promise.all([
        queryClient.invalidateQueries({ queryKey: eventKeys.calendar(calendarId) }),
        queryClient.invalidateQueries({ queryKey: calendarKeys.list }),
      ])
    },
  })
}
