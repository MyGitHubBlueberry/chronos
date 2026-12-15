import { BellIcon, CalendarIcon, GearIcon, ICON_SIZES } from '../../shared/ui/icons/index.js'
import { ROUTES } from '../routes.constants.js'

export const MAIN_CONTENT_ID = 'main-content'

export const APP_TAB_BAR_ICON_SIZE = ICON_SIZES.regular

export const APP_NAV_ITEMS = Object.freeze([
  { to: ROUTES.calendars, Icon: CalendarIcon, labelKey: 'shell.nav.calendars' },
  { to: ROUTES.notifications, Icon: BellIcon, labelKey: 'shell.nav.notifications' },
  { to: ROUTES.settings, Icon: GearIcon, labelKey: 'shell.nav.settings' },
])

export const APP_HEADER_NAV_ITEMS = Object.freeze(APP_NAV_ITEMS.filter(({ to }) => to !== ROUTES.calendars))
