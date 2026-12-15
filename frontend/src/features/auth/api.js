import { apiRequest, getRefreshToken, requestSessionRotation, setSession } from '../../shared/api/index.js'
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

export const logout = () => {
  const token = getRefreshToken()

  if (!token) return Promise.resolve(null)

  return apiRequest(AUTH_API_PATHS.logout, { method: 'POST', body: { token }, auth: false })
}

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

export const updateProfile = (payload) =>
  apiRequest(AUTH_API_PATHS.updateProfile, {
    method: 'PATCH',
    body: payload,
  })

export const verifyPassword = (password) =>
  apiRequest(AUTH_API_PATHS.verifyPassword, {
    method: 'POST',
    body: { password },
  })

export const changePassword = async ({ current_password, new_password }) => {
  const { user } = await requestSessionRotation(AUTH_API_PATHS.changePassword, {
    method: 'POST',
    body: { current_password, new_password },
  })

  return user
}

export const deleteAccount = (password) =>
  apiRequest(AUTH_API_PATHS.deleteAccount, {
    method: 'DELETE',
    body: { password },
  })
