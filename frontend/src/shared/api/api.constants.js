import { StatusCodes } from 'http-status-codes'

export const API_BASE_URL = '/api'

export const REFRESH_TOKEN_STORAGE_KEY = 'chronos.refreshToken'

export const USER_STORAGE_KEY = 'chronos.user'

export const SESSION_REJECTED_STATUSES = Object.freeze([StatusCodes.BAD_REQUEST, StatusCodes.UNAUTHORIZED, StatusCodes.FORBIDDEN])

export const NETWORK_ERROR = 'network_error'
