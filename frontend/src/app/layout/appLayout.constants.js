import { StatusCodes } from 'http-status-codes'
import { BellIcon, CalendarIcon, GearIcon, ICON_SIZES } from '../../shared/ui/icons/index.js'
import { ROUTES } from '../routes.constants.js'

export const MAIN_CONTENT_ID = 'main-content'

export const NOTIFICATIONS_PANEL_ID = 'notifications-panel'

export const NOTIFICATIONS_PANEL_MEDIA_QUERY = '(min-width: 768px)'

export const OUTSIDE_CLICK_MAX_MOVEMENT_PX = 10

export const UNREAD_BADGE_MAX = 9

export const APP_TAB_BAR_ICON_SIZE = ICON_SIZES.regular

export const APP_NAV_ITEMS = Object.freeze([
  { to: ROUTES.calendars, Icon: CalendarIcon, labelKey: 'shell.nav.calendars' },
  {
    to: ROUTES.notifications,
    Icon: BellIcon,
    labelKey: 'shell.nav.notifications',
    unreadLabelKey: 'shell.nav.notificationsUnread',
  },
  { to: ROUTES.settings, Icon: GearIcon, labelKey: 'shell.nav.settings' },
])

export const APP_HEADER_NAV_ITEMS = Object.freeze(APP_NAV_ITEMS.filter(({ to }) => to !== ROUTES.calendars))

export const APP_ROUTE_NOT_FOUND_STATUS = StatusCodes.NOT_FOUND

export const REVALIDATOR_IDLE_STATE = 'idle'

export const ROUTE_ERROR_KINDS = Object.freeze({
  notFound: 'notFound',
  network: 'network',
  chunkLoad: 'chunkLoad',
  unknown: 'unknown',
})
