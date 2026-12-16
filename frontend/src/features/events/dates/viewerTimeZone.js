import { getSessionUser } from '../../../shared/api/index.js'

export const getViewerTimeZone = () => getSessionUser()?.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone
