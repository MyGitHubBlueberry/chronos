import { calendarSettingsKeys } from './calendarSettingsKeys.constants.js'

const isMembersKey = (queryKey) => {
  const membersKey = calendarSettingsKeys.members(queryKey[1])

  return queryKey.length === membersKey.length && membersKey.every((part, index) => part === queryKey[index])
}

export const invalidateAllMembersQueries = (queryClient) =>
  queryClient.invalidateQueries({ predicate: ({ queryKey }) => isMembersKey(queryKey) })
