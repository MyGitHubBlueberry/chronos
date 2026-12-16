import { queryOptions } from '@tanstack/react-query'
import { listInvites } from '../api.js'
import { toInviteViewModel } from '../viewModels/toInviteViewModel.js'
import { calendarSettingsKeys } from './calendarSettingsKeys.constants.js'

export const invitesQueryOptions = (calendarId, { eventId } = {}) =>
  queryOptions({
    queryKey: calendarSettingsKeys.invites(calendarId, eventId),
    queryFn: async () => (await listInvites(calendarId, { event: eventId })).map((raw) => toInviteViewModel(raw)),
  })
