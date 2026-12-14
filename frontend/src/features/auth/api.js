import { apiRequest, setSession } from '../../shared/api/index.js'
import { AUTH_API_PATHS } from './authApi.constants.js'

export const login = async (credentials) => {
  const { jwt, refresh, user } = await apiRequest(AUTH_API_PATHS.login, {
    method: 'POST',
    body: credentials,
    auth: false,
  })

  setSession({ jwt, refresh })

  return user
}

export const confirmEmail = (token) =>
  apiRequest(AUTH_API_PATHS.confirmEmail(token), {
    method: 'POST',
    auth: false,
  })
