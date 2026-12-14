import { RESET_PASSWORD_TOKEN_PARAM } from '../auth.constants.js'

export const resetPasswordLoader = () => {
  const token = new URLSearchParams(window.location.hash.slice(1)).get(RESET_PASSWORD_TOKEN_PARAM)

  if (window.location.hash) window.history.replaceState(null, '', window.location.pathname)

  return { token }
}
