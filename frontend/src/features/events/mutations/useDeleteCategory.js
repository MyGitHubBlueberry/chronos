import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteCategory } from '../api.js'
import { eventKeys, eventMutationKeys } from '../queries/eventKeys.constants.js'
import { invalidateCalendarEvents } from './invalidateCalendarEvents.js'

export const useDeleteCategory = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: eventMutationKeys.deleteCategory,
    mutationFn: ({ calendarId, categoryId }) => deleteCategory(calendarId, categoryId),
    onSuccess: (_data, { calendarId }) => {
      queryClient.invalidateQueries({ queryKey: eventKeys.categories(calendarId) })
      invalidateCalendarEvents(queryClient, calendarId)
    },
  })
}
