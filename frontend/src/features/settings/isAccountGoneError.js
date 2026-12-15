import { StatusCodes } from 'http-status-codes'
import { ApiError } from '../../shared/api/index.js'

export const isAccountGoneError = (error) => error instanceof ApiError && error.status === StatusCodes.NOT_FOUND
