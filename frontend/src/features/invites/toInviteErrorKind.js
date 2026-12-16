import { StatusCodes } from 'http-status-codes'
import { NetworkError } from '../../shared/api/index.js'
import {
  INVITE_ERROR_KINDS,
  INVITE_ERROR_KINDS_BY_CODE,
  INVITE_ERROR_KINDS_BY_MESSAGE,
  INVITE_ERROR_KINDS_BY_STATUS,
  INVITE_FORBIDDEN_KINDS_BY_MESSAGE,
} from './invites.constants.js'

const kindByMessage = (status, message) => {
  const table = status === StatusCodes.FORBIDDEN ? INVITE_FORBIDDEN_KINDS_BY_MESSAGE : INVITE_ERROR_KINDS_BY_MESSAGE

  return Object.hasOwn(table, message) ? table[message] : undefined
}

export const toInviteErrorKind = (error) => {
  if (error instanceof NetworkError) return INVITE_ERROR_KINDS.network
  if (error?.status >= StatusCodes.INTERNAL_SERVER_ERROR) return INVITE_ERROR_KINDS.server

  return (
    INVITE_ERROR_KINDS_BY_CODE[error?.code] ??
    kindByMessage(error?.status, error?.message) ??
    INVITE_ERROR_KINDS_BY_STATUS[error?.status] ??
    INVITE_ERROR_KINDS.unknown
  )
}
