export const MEMBERS_PAGE_LIMIT = 100

export const INVITES_PAGE_LIMIT = 100

const calendarPath = (calendarId) => `/calendar/${encodeURIComponent(calendarId)}`

export const CALENDAR_SETTINGS_API_PATHS = Object.freeze({
  calendar: calendarPath,
  archive: (calendarId) => `${calendarPath(calendarId)}/archive`,
  members: (calendarId) => `${calendarPath(calendarId)}/members`,
  member: (calendarId, userId) => `${calendarPath(calendarId)}/members/${encodeURIComponent(userId)}`,
  invites: (calendarId) => `${calendarPath(calendarId)}/invites`,
  invite: (calendarId, inviteId) => `${calendarPath(calendarId)}/invites/${encodeURIComponent(inviteId)}`,
})

export const CALENDAR_SETTINGS_QUERY_PARAMS = Object.freeze({
  page: 'page',
  limit: 'limit',
  status: 'status',
  event: 'event',
})
