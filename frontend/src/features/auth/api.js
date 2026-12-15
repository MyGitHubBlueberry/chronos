import { apiRequest, setSession } from '../../shared/api/index.js'
import { AUTH_API_PATHS } from './authApi.constants.js'

export const login = async (credentials) => {
  const { jwt, refresh, user } = await apiRequest(AUTH_API_PATHS.login, {
    method: 'POST',
    body: credentials,
    auth: false,
  })

  setSession({ jwt, refresh, user })

  return user
}

export const logout = () => apiRequest(AUTH_API_PATHS.logout, { method: 'POST' })

export const confirmEmail = (token) =>
  apiRequest(AUTH_API_PATHS.confirmEmail(token), {
    method: 'POST',
    auth: false,
  })

export const register = (payload) =>
  apiRequest(AUTH_API_PATHS.register, {
    method: 'POST',
    body: payload,
    auth: false,
  })

export const resendEmailVerification = (email) =>
  apiRequest(AUTH_API_PATHS.resendEmailVerification, {
    method: 'POST',
    body: { email },
    auth: false,
  })

export const requestPasswordReset = (email) =>
  apiRequest(AUTH_API_PATHS.resendPasswordResetVerification, {
    method: 'POST',
    body: { email },
    auth: false,
  })

export const resetPassword = (token, new_password) =>
  apiRequest(AUTH_API_PATHS.resetPassword(token), {
    method: 'POST',
    body: { new_password },
    auth: false,
  })
