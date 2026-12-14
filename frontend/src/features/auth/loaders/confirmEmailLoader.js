import { ApiError, NetworkError } from '../../../shared/api/index.js'
import { UNREACHABLE_SERVER_STATUSES } from '../../../shared/forms/forms.constants.js'
import { confirmEmail } from '../api.js'
import { CONFIRM_EMAIL_STATUS, CONFIRM_EMAIL_TOKEN_PARAM } from '../auth.constants.js'

const readToken = () => new URLSearchParams(window.location.hash.slice(1)).get(CONFIRM_EMAIL_TOKEN_PARAM)

const stripTokenFromAddressBar = () => window.history.replaceState(null, '', window.location.pathname)

const isServerUnreachable = (error) =>
  error instanceof NetworkError || UNREACHABLE_SERVER_STATUSES.includes(error.status)

const settle = (status) => {
  stripTokenFromAddressBar()
  return status
}

export const confirmEmailLoader = async () => {
  const token = readToken()
  if (!token) return settle(CONFIRM_EMAIL_STATUS.invalid)

  try {
    await confirmEmail(token)
    return settle(CONFIRM_EMAIL_STATUS.confirmed)
  } catch (error) {
    if (!(error instanceof ApiError)) throw error
    if (isServerUnreachable(error)) return CONFIRM_EMAIL_STATUS.network

    return settle(CONFIRM_EMAIL_STATUS.invalid)
  }
}
