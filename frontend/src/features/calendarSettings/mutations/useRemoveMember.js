import { useMutation, useQueryClient } from '@tanstack/react-query'
import { removeMember } from '../api.js'
import { MIN_MEMBERS_COUNT } from '../calendarSettings.constants.js'
import { calendarSettingsKeys, calendarSettingsMutationKeys } from '../queries/calendarSettingsKeys.constants.js'
import { patchCalendarCaches } from '../queries/patchCalendarCaches.js'

export const useRemoveMember = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: calendarSettingsMutationKeys.removeMember,
    mutationFn: ({ calendarId, userId }) => removeMember(calendarId, userId),
    onSuccess: (_data, { calendarId, userId }) => {
      queryClient.setQueryData(calendarSettingsKeys.members(calendarId), (members) =>
        members?.filter((member) => member.userId !== userId),
      )
      patchCalendarCaches(queryClient, calendarId, (calendar) => ({
        ...calendar,
        membersCount: Math.max(calendar.membersCount - 1, MIN_MEMBERS_COUNT),
      }))
    },
    onSettled: (_data, _error, { calendarId }) =>
      queryClient.invalidateQueries({ queryKey: calendarSettingsKeys.members(calendarId) }),
  })
}
