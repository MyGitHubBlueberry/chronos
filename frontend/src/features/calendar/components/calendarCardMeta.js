import { CALENDAR_CARD_META } from './CalendarCard.constants.js'

export const getCalendarCardMeta = (calendar) =>
  [
    calendar.isHidden && CALENDAR_CARD_META.hidden,
    calendar.isArchived && CALENDAR_CARD_META.archived,
    calendar.isMuted && CALENDAR_CARD_META.muted,
    calendar.isDefault && CALENDAR_CARD_META.default,
    calendar.isHoliday && CALENDAR_CARD_META.holidays,
    !calendar.isOwner && calendar.membersCount > 1 && CALENDAR_CARD_META.shared,
    calendar.membersCount > 1 && { ...CALENDAR_CARD_META.members, count: calendar.membersCount },
  ].filter(Boolean)
