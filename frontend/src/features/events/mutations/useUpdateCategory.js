import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateCategory } from '../api.js'
import { eventKeys, eventMutationKeys } from '../queries/eventKeys.constants.js'
import { toCategoryPayload } from '../viewModels/toCategoryPayload.js'

export const useUpdateCategory = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: eventMutationKeys.updateCategory,
    mutationFn: ({ calendarId, categoryId, values }) => updateCategory(calendarId, categoryId, toCategoryPayload(values)),
    onSuccess: (_data, { calendarId }) => {
      queryClient.invalidateQueries({ queryKey: eventKeys.categories(calendarId) })
    },
  })
}
