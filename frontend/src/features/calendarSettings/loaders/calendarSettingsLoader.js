import { awaitPrimaryThenSiblings, queryClient } from '../../../shared/query/index.js'
import { calendarDetailQueryOptions } from '../../events/queries/calendarDetailQueryOptions.js'
import { categoriesQueryOptions } from '../../events/queries/categoriesQueryOptions.js'
import { CALENDAR_SETTINGS_ROUTE_PARAMS } from '../calendarSettings.constants.js'
import { getCalendarSettingsCapabilities } from '../permissions/getCalendarSettingsCapabilities.js'
import { invitesQueryOptions } from '../queries/invitesQueryOptions.js'
import { membersQueryOptions } from '../queries/membersQueryOptions.js'

export const calendarSettingsLoader = async ({ params }) => {
  const calendarId = params[CALENDAR_SETTINGS_ROUTE_PARAMS.calendarId]
  const detail = queryClient.ensureQueryData({ ...calendarDetailQueryOptions(calendarId), revalidateIfStale: true })

  const invites = detail.then((calendar) =>
    getCalendarSettingsCapabilities(calendar).canListInvites
      ? queryClient.ensureQueryData(invitesQueryOptions(calendarId)).catch(() => null)
      : null,
  )

  await awaitPrimaryThenSiblings(detail, [
    invites,
    queryClient.ensureQueryData(membersQueryOptions(calendarId)),
    queryClient.ensureQueryData(categoriesQueryOptions(calendarId)),
  ])

  return null
}
