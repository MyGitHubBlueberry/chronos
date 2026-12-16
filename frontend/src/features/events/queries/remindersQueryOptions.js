import { queryOptions } from '@tanstack/react-query'
import { listReminders } from '../api.js'
import { toReminderRowViewModel } from '../viewModels/toReminderRowViewModel.js'
import { eventKeys } from './eventKeys.constants.js'

export const remindersQueryOptions = (calendarId, eventId) =>
  queryOptions({
    queryKey: eventKeys.reminders(calendarId, eventId),
    queryFn: async () => (await listReminders(calendarId, eventId)).map((raw) => toReminderRowViewModel(raw)),
  })
