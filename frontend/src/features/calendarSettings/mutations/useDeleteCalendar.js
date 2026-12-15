import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteCalendar } from '../api.js'
import { calendarSettingsMutationKeys } from '../queries/calendarSettingsKeys.constants.js'
import { removeCalendarQueries } from '../queries/removeCalendarQueries.js'

export const useDeleteCalendar = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: calendarSettingsMutationKeys.deleteCalendar,
    mutationFn: ({ calendarId }) => deleteCalendar(calendarId),
    onSuccess: (_data, { calendarId }) => removeCalendarQueries(queryClient, calendarId),
  })
}
