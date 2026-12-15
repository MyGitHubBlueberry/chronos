import { REFRESH_TOKEN_STORAGE_KEY, USER_STORAGE_KEY } from './api.constants.js'

const state = { jwt: null, user: null }

const sessionExpiredListeners = new Set()

const readStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem(USER_STORAGE_KEY))
  } catch {
    return null
  }
}

export const getJwt = () => state.jwt

export const getRefreshToken = () => localStorage.getItem(REFRESH_TOKEN_STORAGE_KEY)

export const hasSession = () => Boolean(getRefreshToken())

export const getSessionUser = () => {
  state.user ??= readStoredUser()
  return state.user
}

export const setSession = ({ jwt: nextJwt, refresh, user }) => {
  state.jwt = nextJwt
  localStorage.setItem(REFRESH_TOKEN_STORAGE_KEY, refresh)

  if (user === undefined) return

  state.user = user
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user))
}

export const updateSessionUser = (user) => {
  if (!hasSession()) return

  state.user = user
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user))
}

export const hasLiveSession = () => state.jwt !== null || state.user !== null

export const clearSession = () => {
  state.jwt = null
  state.user = null
  localStorage.removeItem(REFRESH_TOKEN_STORAGE_KEY)
  localStorage.removeItem(USER_STORAGE_KEY)
}

export const onSessionExpired = (listener) => {
  sessionExpiredListeners.add(listener)

  return () => sessionExpiredListeners.delete(listener)
}

export const expireSession = () => {
  clearSession()
  sessionExpiredListeners.forEach((listener) => listener())
}

export const onRefreshTokenRemoved = (listener) => {
  const handleStorage = ({ storageArea, key }) => {
    const touchesToken = key === REFRESH_TOKEN_STORAGE_KEY || key === null
    if (storageArea === localStorage && touchesToken && !getRefreshToken()) listener()
  }

  window.addEventListener('storage', handleStorage)

  return () => window.removeEventListener('storage', handleStorage)
}
