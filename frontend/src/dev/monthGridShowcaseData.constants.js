import { parseDayKey } from '../features/events/dates/parseDayKey.js'
import showcaseMessages from '../locales/en/uiShowcase.json'
import { buildMonthShowcaseEvents } from './buildMonthShowcaseEvents.js'
import { SHOWCASE_MONTH_CALENDAR, SHOWCASE_MONTH_CATEGORIES, SHOWCASE_MONTH_GRID } from './monthGridShowcase.constants.js'

const { monthGrid } = showcaseMessages

export const SHOWCASE_EVENTS = buildMonthShowcaseEvents(monthGrid.events)

export const SHOWCASE_CATEGORIES = SHOWCASE_MONTH_CATEGORIES.map((category) => ({
  ...category,
  title: monthGrid.categories[category.id],
}))

export const SHOWCASE_TODAY = parseDayKey(SHOWCASE_MONTH_GRID.todayKey)

export const SHOWCASE_RECURRING_IDS = new Set()

export const SHOWCASE_DISPLAY_CONTEXT = {
  calendar: SHOWCASE_MONTH_CALENDAR,
  categories: SHOWCASE_CATEGORIES,
  categoriesById: new Map(SHOWCASE_CATEGORIES.map((category) => [category.id, category])),
  recurringIds: SHOWCASE_RECURRING_IDS,
  sessionUserId: SHOWCASE_MONTH_GRID.sessionUserId,
}
