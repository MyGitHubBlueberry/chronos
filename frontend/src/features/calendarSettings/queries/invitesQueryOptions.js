import { queryOptions } from '@tanstack/react-query'
import { listInvites } from '../api.js'
import { toInviteViewModel } from '../viewModels/toInviteViewModel.js'
import { calendarSettingsKeys } from './calendarSettingsKeys.constants.js'

export const invitesQueryOptions = (calendarId) =>
  queryOptions({
    queryKey: calendarSettingsKeys.invites(calendarId),
    queryFn: async () => (await listInvites(calendarId)).map((raw) => toInviteViewModel(raw)),
  })
