export const eventKeys = Object.freeze({
  all: ['events'],
  calendar: (calendarId) => ['events', 'calendar', calendarId],
  categories: (calendarId) => ['events', 'categories', calendarId],
  rangesRoot: ['events', 'ranges'],
  ranges: (calendarId) => ['events', 'ranges', calendarId],
  range: (calendarId, params) => ['events', 'ranges', calendarId, params],
  details: (calendarId) => ['events', 'details', calendarId],
  detail: (calendarId, eventId) => ['events', 'details', calendarId, eventId],
  reminders: (calendarId, eventId) => ['events', 'reminders', calendarId, eventId],
})

export const eventMutationKeys = Object.freeze({
  setTaskDone: ['events', 'setTaskDone'],
  create: ['events', 'create'],
  update: ['events', 'update'],
  remove: ['events', 'remove'],
  removeAttendee: ['events', 'removeAttendee'],
  createCategory: ['events', 'createCategory'],
  updateCategory: ['events', 'updateCategory'],
  deleteCategory: ['events', 'deleteCategory'],
  createReminder: ['events', 'createReminder'],
  deleteReminder: ['events', 'deleteReminder'],
})

export const RANGE_KEY_CALENDAR_INDEX = 2
