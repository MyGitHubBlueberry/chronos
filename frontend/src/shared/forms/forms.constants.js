import { StatusCodes } from 'http-status-codes'

export const FORM_ERROR_KEYS = Object.freeze({
  network: 'network',
  unknown: 'unknown',
})

export const UNREACHABLE_SERVER_STATUSES = Object.freeze([
  StatusCodes.BAD_GATEWAY,
  StatusCodes.SERVICE_UNAVAILABLE,
  StatusCodes.GATEWAY_TIMEOUT,
])
