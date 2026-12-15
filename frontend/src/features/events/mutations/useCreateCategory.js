import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createCategory } from '../api.js'
import { eventKeys, eventMutationKeys } from '../queries/eventKeys.constants.js'
import { toCategoryPayload } from '../viewModels/toCategoryPayload.js'

export const useCreateCategory = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: eventMutationKeys.createCategory,
    mutationFn: ({ calendarId, values }) => createCategory(calendarId, toCategoryPayload(values)),
    onSuccess: (_data, { calendarId }) => {
      queryClient.invalidateQueries({ queryKey: eventKeys.categories(calendarId) })
    },
  })
}
