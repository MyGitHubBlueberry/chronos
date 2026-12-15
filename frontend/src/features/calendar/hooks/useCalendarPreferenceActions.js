import { CALENDAR_PREFERENCE_FIELDS } from '../calendarApi.constants.js'
import { useUpdateCalendarPreferences } from '../queries/useUpdateCalendarPreferences.js'
import { toCalendarErrorKey } from '../toCalendarErrorKey.js'

export const useCalendarPreferenceActions = ({ onError }) => {
  const updatePreferences = useUpdateCalendarPreferences()

  const update = (calendar, patch) =>
    updatePreferences({ id: calendar.id, patch }).catch((error) => onError(toCalendarErrorKey(error)))

  const toggleFavorite = (calendar) => update(calendar, { [CALENDAR_PREFERENCE_FIELDS.favorited]: !calendar.isFavorited })

  const setHidden = (calendar, isHidden) => update(calendar, { [CALENDAR_PREFERENCE_FIELDS.hidden]: isHidden })

  return { toggleFavorite, setHidden }
}
