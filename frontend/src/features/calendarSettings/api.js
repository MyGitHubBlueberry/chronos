import { apiRequest } from '../../shared/api/index.js'
import { fetchAllPages } from '../events/fetchAllPages.js'
import { toQueryString } from '../events/toQueryString.js'
import {
  CALENDAR_SETTINGS_API_PATHS,
  CALENDAR_SETTINGS_QUERY_PARAMS,
  INVITES_PAGE_LIMIT,
  MEMBERS_PAGE_LIMIT,
} from './calendarSettingsApi.constants.js'

export const updateCalendar = (calendarId, { title, description, color }) =>
  apiRequest(CALENDAR_SETTINGS_API_PATHS.calendar(calendarId), { method: 'PATCH', body: { title, description, color } })

export const deleteCalendar = (calendarId) =>
  apiRequest(CALENDAR_SETTINGS_API_PATHS.calendar(calendarId), { method: 'DELETE' })

export const archiveCalendar = (calendarId) =>
  apiRequest(CALENDAR_SETTINGS_API_PATHS.archive(calendarId), { method: 'POST' })

export const unarchiveCalendar = (calendarId) =>
  apiRequest(CALENDAR_SETTINGS_API_PATHS.archive(calendarId), { method: 'DELETE' })

export const listMembers = (calendarId) =>
  fetchAllPages((page) =>
    apiRequest(
      `${CALENDAR_SETTINGS_API_PATHS.members(calendarId)}${toQueryString({
        [CALENDAR_SETTINGS_QUERY_PARAMS.page]: page,
        [CALENDAR_SETTINGS_QUERY_PARAMS.limit]: MEMBERS_PAGE_LIMIT,
      })}`,
    ),
  )

export const updateMemberPermissions = (calendarId, userId, patch) =>
  apiRequest(CALENDAR_SETTINGS_API_PATHS.member(calendarId, userId), { method: 'PATCH', body: patch })

export const removeMember = (calendarId, userId) =>
  apiRequest(CALENDAR_SETTINGS_API_PATHS.member(calendarId, userId), { method: 'DELETE' })

export const listInvites = (calendarId, { status, event } = {}) =>
  fetchAllPages((page) =>
    apiRequest(
      `${CALENDAR_SETTINGS_API_PATHS.invites(calendarId)}${toQueryString({
        [CALENDAR_SETTINGS_QUERY_PARAMS.status]: status,
        [CALENDAR_SETTINGS_QUERY_PARAMS.event]: event,
        [CALENDAR_SETTINGS_QUERY_PARAMS.page]: page,
        [CALENDAR_SETTINGS_QUERY_PARAMS.limit]: INVITES_PAGE_LIMIT,
      })}`,
    ),
  )

export const createInvite = (calendarId, body) =>
  apiRequest(CALENDAR_SETTINGS_API_PATHS.invites(calendarId), { method: 'POST', body })

export const revokeInvite = (calendarId, inviteId) =>
  apiRequest(CALENDAR_SETTINGS_API_PATHS.invite(calendarId, inviteId), { method: 'DELETE' })
