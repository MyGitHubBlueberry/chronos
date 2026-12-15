import { VIEW_ENTRY_SELECTOR } from '../calendarView.constants.js'

export const resolveViewEntry = (headingId) => {
  const heading = document.getElementById(headingId)

  return heading?.closest('section')?.querySelector(VIEW_ENTRY_SELECTOR) ?? heading
}
