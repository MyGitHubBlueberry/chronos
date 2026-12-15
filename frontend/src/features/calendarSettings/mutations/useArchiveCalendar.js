import { useMutation, useQueryClient } from '@tanstack/react-query'
import { archiveCalendar } from '../api.js'
import { applyArchiveDoc } from '../queries/applyCalendarDoc.js'
import { calendarSettingsMutationKeys } from '../queries/calendarSettingsKeys.constants.js'
import { patchCalendarCaches } from '../queries/patchCalendarCaches.js'

export const useArchiveCalendar = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: calendarSettingsMutationKeys.archive,
    mutationFn: ({ calendarId }) => archiveCalendar(calendarId),
    onSuccess: (doc, { calendarId }) =>
      patchCalendarCaches(queryClient, calendarId, (calendar) => applyArchiveDoc(calendar, doc)),
  })
}
