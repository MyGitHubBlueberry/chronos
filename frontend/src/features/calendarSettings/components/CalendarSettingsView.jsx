import { useSuspenseQuery } from '@tanstack/react-query'
import { calendarDetailQueryOptions } from '../../events/queries/calendarDetailQueryOptions.js'
import CalendarActionsSection from './CalendarActionsSection.jsx'
import CalendarDetailsSection from './CalendarDetailsSection.jsx'
import CalendarSettingsHeader from './CalendarSettingsHeader.jsx'
import CategoriesSection from './CategoriesSection.jsx'
import InvitesSection from './InvitesSection.jsx'
import MembersSection from './MembersSection.jsx'
import MyPermissionsSection from './MyPermissionsSection.jsx'
import PreferencesSection from './PreferencesSection.jsx'
import { getCalendarSettingsCapabilities } from '../permissions/getCalendarSettingsCapabilities.js'
import styles from './CalendarSettingsView.module.css'

const CalendarSettingsView = ({ calendarId, onLeave }) => {
  const { data: calendar } = useSuspenseQuery(calendarDetailQueryOptions(calendarId))
  const capabilities = getCalendarSettingsCapabilities(calendar)

  return (
    <div className={styles.page}>
      <CalendarSettingsHeader calendar={calendar} />
      <div className={styles.sections}>
        <CalendarDetailsSection calendar={calendar} canEdit={capabilities.canEditCalendar} />
        {capabilities.canEditPreferences && <PreferencesSection calendar={calendar} canHide={capabilities.canHide} />}
        {capabilities.canViewMembers && <MembersSection calendarId={calendarId} capabilities={capabilities} />}
        {capabilities.canListInvites && <InvitesSection calendarId={calendarId} canInvite={capabilities.canInvite} />}
        {capabilities.canViewCategories && (
          <CategoriesSection calendarId={calendarId} canManage={capabilities.canManageCategories} />
        )}
        {calendar.isMember && !calendar.isOwner && <MyPermissionsSection permissions={calendar.permissions} />}
        <CalendarActionsSection calendar={calendar} capabilities={capabilities} onLeave={onLeave} />
      </div>
    </div>
  )
}

export default CalendarSettingsView
