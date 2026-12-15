import { useMutation, useQueryClient } from '@tanstack/react-query'
import { unarchiveCalendar } from '../api.js'
import { applyArchiveDoc } from '../queries/applyCalendarDoc.js'
import { calendarSettingsMutationKeys } from '../queries/calendarSettingsKeys.constants.js'
import { patchCalendarCaches } from '../queries/patchCalendarCaches.js'

export const useUnarchiveCalendar = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: calendarSettingsMutationKeys.unarchive,
    mutationFn: ({ calendarId }) => unarchiveCalendar(calendarId),
    onSuccess: (doc, { calendarId }) =>
      patchCalendarCaches(queryClient, calendarId, (calendar) => applyArchiveDoc(calendar, doc)),
  })
}
