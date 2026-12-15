import { StatusCodes } from 'http-status-codes'
import { STALE_INVITE_FORBIDDEN_MESSAGES, STALE_INVITE_STATUSES } from './notifications.constants.js'

export const isStaleInviteError = (error) =>
  STALE_INVITE_STATUSES.includes(error?.status) ||
  (error?.status === StatusCodes.FORBIDDEN && STALE_INVITE_FORBIDDEN_MESSAGES.includes(error.message))
