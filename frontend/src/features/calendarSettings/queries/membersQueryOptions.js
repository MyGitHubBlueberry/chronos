import { queryOptions } from '@tanstack/react-query'
import { getSessionUser } from '../../../shared/api/index.js'
import { listMembers } from '../api.js'
import { toMemberViewModel } from '../viewModels/toMemberViewModel.js'
import { calendarSettingsKeys } from './calendarSettingsKeys.constants.js'

export const membersQueryOptions = (calendarId) =>
  queryOptions({
    queryKey: calendarSettingsKeys.members(calendarId),
    queryFn: async () => {
      const sessionUser = getSessionUser()

      return (await listMembers(calendarId)).map((raw) => toMemberViewModel(raw, sessionUser))
    },
  })
