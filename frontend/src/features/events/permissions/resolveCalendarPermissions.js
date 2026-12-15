import { CALENDAR_PERMISSION_KEYS } from '../events.constants.js'

const buildPermissions = (isGranted) =>
  Object.fromEntries(Object.keys(CALENDAR_PERMISSION_KEYS).map((name) => [name, isGranted(CALENDAR_PERMISSION_KEYS[name])]))

export const resolveCalendarPermissions = (calendar, sessionUserId) => {
  if (sessionUserId && calendar.owner === sessionUserId) return buildPermissions(() => true)

  const member = sessionUserId ? calendar.members?.find((item) => item.user === sessionUserId) : undefined

  return buildPermissions((key) => member?.permissions?.[key] === true)
}
