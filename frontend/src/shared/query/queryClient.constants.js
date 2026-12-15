import { StatusCodes } from 'http-status-codes'

export const QUERY_STALE_TIME_MS = 30_000

export const QUERY_POLL_INTERVAL_MS = 15_000

export const QUERY_MAX_RETRIES = 2

export const QUERY_NETWORK_MODE = 'always'

export const CLIENT_ERROR_MIN_STATUS = StatusCodes.BAD_REQUEST

export const CLIENT_ERROR_MAX_STATUS = StatusCodes.INTERNAL_SERVER_ERROR

export const SETTLED_REJECTED = 'rejected'

export const QUERY_ERROR_STATUS = 'error'
