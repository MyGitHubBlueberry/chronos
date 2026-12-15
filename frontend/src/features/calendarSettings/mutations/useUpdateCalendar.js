import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateCalendar } from '../api.js'
import { applyCalendarDoc } from '../queries/applyCalendarDoc.js'
import { calendarSettingsMutationKeys } from '../queries/calendarSettingsKeys.constants.js'
import { patchCalendarCaches } from '../queries/patchCalendarCaches.js'
import { toCalendarPayload } from '../viewModels/toCalendarPayload.js'

export const useUpdateCalendar = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: calendarSettingsMutationKeys.updateCalendar,
    mutationFn: ({ calendarId, values }) => updateCalendar(calendarId, toCalendarPayload(values)),
    onSuccess: (doc, { calendarId }) =>
      patchCalendarCaches(queryClient, calendarId, (calendar) => applyCalendarDoc(calendar, doc)),
  })
}
