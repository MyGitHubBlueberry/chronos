import { useMutation, useQueryClient } from '@tanstack/react-query'
import { calendarKeys } from '../../calendar/queries/calendarKeys.constants.js'
import { eventKeys } from '../../events/queries/eventKeys.constants.js'
import { INVITE_DECISIONS } from '../notifications.constants.js'
import { respondToInvite } from '../respondToInvite.js'
import { notificationKeys, notificationMutationKeys } from './notificationKeys.constants.js'

export const useRespondToInvite = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: notificationMutationKeys.respondToInvite,
    mutationFn: respondToInvite,
    onSuccess: (_invite, { decision }) =>
      decision === INVITE_DECISIONS.accept
        ? Promise.all([
            queryClient.invalidateQueries({ queryKey: calendarKeys.list }),
            queryClient.invalidateQueries({ queryKey: eventKeys.rangesRoot }),
          ])
        : undefined,
    onSettled: () => queryClient.invalidateQueries({ queryKey: notificationKeys.all }),
  })
}
