import { StatusCodes } from 'http-status-codes'
import { EVENT_ATTENDEE_ERROR_CODES } from './events.constants.js'

export const isAttendeeAlreadyGone = (error) =>
  error?.status === StatusCodes.NOT_FOUND && error?.code === EVENT_ATTENDEE_ERROR_CODES.missing
