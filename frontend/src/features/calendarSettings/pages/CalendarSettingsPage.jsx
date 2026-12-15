import { useState } from 'react'
import { useParams } from 'react-router'
import { CALENDAR_SETTINGS_ROUTE_PARAMS } from '../calendarSettings.constants.js'
import CalendarSettingsView from '../components/CalendarSettingsView.jsx'

const CalendarSettingsPage = () => {
  const calendarId = useParams()[CALENDAR_SETTINGS_ROUTE_PARAMS.calendarId]
  const [leftCalendarId, setLeftCalendarId] = useState(null)

  if (leftCalendarId === calendarId) return null

  return <CalendarSettingsView key={calendarId} calendarId={calendarId} onLeave={() => setLeftCalendarId(calendarId)} />
}

export default CalendarSettingsPage
