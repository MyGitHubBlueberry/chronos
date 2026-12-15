import { useState } from 'react'
import { CALENDAR_NOTICE_KEYS, CALENDAR_NOTICE_TONES } from '../calendar.constants.js'

export const useCalendarsNotice = () => {
  const [notice, setNotice] = useState(null)

  const showHiddenNotice = (calendar, { focusUndo }) =>
    setNotice({
      tone: CALENDAR_NOTICE_TONES.info,
      messageKey: CALENDAR_NOTICE_KEYS.hidden,
      values: { title: calendar.title },
      undoCalendar: calendar,
      focusUndo,
    })

  const showCreatedNotice = (title) =>
    setNotice({ tone: CALENDAR_NOTICE_TONES.info, messageKey: CALENDAR_NOTICE_KEYS.created, values: { title } })

  const showInfoNotice = ({ messageKey, values }) =>
    setNotice({ tone: CALENDAR_NOTICE_TONES.info, messageKey, values })

  const showErrorNotice = (messageKey) => setNotice({ tone: CALENDAR_NOTICE_TONES.error, messageKey })

  const dismissNotice = () => setNotice(null)

  return { notice, showHiddenNotice, showCreatedNotice, showInfoNotice, showErrorNotice, dismissNotice }
}
