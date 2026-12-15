import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createCalendar } from '../api.js'
import { calendarKeys, calendarMutationKeys } from './calendarKeys.constants.js'

export const useCreateCalendar = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: calendarMutationKeys.create,
    mutationFn: createCalendar,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: calendarKeys.list })
    },
  })
}
