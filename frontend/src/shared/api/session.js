import { REFRESH_TOKEN_STORAGE_KEY } from './api.constants.js'

const state = { jwt: null }

export const getJwt = () => state.jwt

export const getRefreshToken = () => localStorage.getItem(REFRESH_TOKEN_STORAGE_KEY)

export const setSession = ({ jwt: nextJwt, refresh }) => {
  state.jwt = nextJwt
  localStorage.setItem(REFRESH_TOKEN_STORAGE_KEY, refresh)
}

export const clearSession = () => {
  state.jwt = null
  localStorage.removeItem(REFRESH_TOKEN_STORAGE_KEY)
}
