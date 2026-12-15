import { JOINABLE_PREVIEW_STATUSES } from './invites.constants.js'

export const isJoinablePreviewStatus = (status) => status === null || JOINABLE_PREVIEW_STATUSES.includes(status)
