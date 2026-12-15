import { CREATE_SLOT_MINUTES, FINE_POINTER_QUERY } from '../calendarView.constants.js'
import { slotTimeKeyAt } from '../dates/slotTimeKeyAt.js'

export const toSlotClickHandler = (day, onCreateAt) =>
  onCreateAt
    ? (event) => {
        if (event.target !== event.currentTarget || !window.matchMedia(FINE_POINTER_QUERY).matches) return

        const rect = event.currentTarget.getBoundingClientRect()

        onCreateAt(day, slotTimeKeyAt((event.clientY - rect.top) / rect.height, CREATE_SLOT_MINUTES))
      }
    : undefined
