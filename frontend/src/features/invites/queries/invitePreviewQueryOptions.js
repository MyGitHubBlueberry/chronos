import { queryOptions } from '@tanstack/react-query'
import { getInvitePreview } from '../api.js'
import { toInvitePreviewViewModel } from '../toInvitePreviewViewModel.js'
import { inviteKeys } from './inviteKeys.constants.js'

export const invitePreviewQueryOptions = (token) =>
  queryOptions({
    queryKey: inviteKeys.preview(token),
    queryFn: async () => toInvitePreviewViewModel(await getInvitePreview(token)),
    staleTime: 0,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  })
