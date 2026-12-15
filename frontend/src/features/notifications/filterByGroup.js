import { NOTIFICATION_GROUP_ALL } from './notifications.constants.js'

export const filterByGroup = (list, group) =>
  group === NOTIFICATION_GROUP_ALL ? list : list.filter((notification) => notification.group === group)
