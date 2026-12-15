import { useMutation, useQueryClient } from '@tanstack/react-query'
import { getSessionUser } from '../../../shared/api/index.js'
import { removeMember } from '../api.js'
import { calendarSettingsMutationKeys } from '../queries/calendarSettingsKeys.constants.js'
import { removeCalendarQueries } from '../queries/removeCalendarQueries.js'

export const useLeaveCalendar = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: calendarSettingsMutationKeys.leave,
    mutationFn: ({ calendarId }) => removeMember(calendarId, getSessionUser()?._id),
    onSuccess: (_data, { calendarId }) => removeCalendarQueries(queryClient, calendarId),
  })
}
