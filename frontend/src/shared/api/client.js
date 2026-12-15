import ky, { isHTTPError } from 'ky'
import { StatusCodes } from 'http-status-codes'
import { API_BASE_URL, REFRESH_LOCK_NAME, ROTATION_SETTLE_DELAY_MS, SESSION_REJECTED_STATUSES } from './api.constants.js'
import { ApiError } from './ApiError.js'
import { API_PATHS } from './apiPaths.constants.js'
import { NetworkError } from './NetworkError.js'
import { clearSession, expireSession, getJwt, getRefreshToken, setSession } from './session.js'

const refreshState = { pending: null }

const isAuthed = (options) => options.context.auth !== false

const attachAuthorization = ({ request, options }) => {
  const jwt = getJwt()
  if (isAuthed(options) && jwt) request.headers.set('Authorization', `Bearer ${jwt}`)
}

const requestRefresh = (token) => api.post(API_PATHS.refreshJwt, { json: { token }, context: { auth: false } }).json()

const readSettledRefreshToken = async (rejectedToken) => {
  if (getRefreshToken() !== rejectedToken) return getRefreshToken()

  await new Promise((resolve) => setTimeout(resolve, ROTATION_SETTLE_DELAY_MS))

  return getRefreshToken()
}

const refreshWithToken = async (token, canRetry) => {
  try {
    setSession(await requestRefresh(token))
    return true
  } catch (error) {
    if (!SESSION_REJECTED_STATUSES.includes(error.status)) throw error

    const storedToken = await readSettledRefreshToken(token)
    const rotatedElsewhere = Boolean(storedToken) && storedToken !== token

    if (rotatedElsewhere && canRetry) return refreshWithToken(storedToken, false)
    if (!rotatedElsewhere) expireSession()

    return false
  }
}

const refreshSession = async () => {
  const token = getRefreshToken()

  if (!token) {
    clearSession()
    return false
  }

  return refreshWithToken(token, true)
}

const withRefreshLock = (task) => (navigator.locks ? navigator.locks.request(REFRESH_LOCK_NAME, task) : task())

const refreshExclusively = () => withRefreshLock(refreshSession)

const refreshOnce = () => {
  refreshState.pending ??= refreshExclusively().finally(() => {
    refreshState.pending = null
  })
  return refreshState.pending
}

const refreshForRequest = (options) =>
  options.context.refreshLockHeld && navigator.locks ? refreshSession() : refreshOnce()

const retryUnauthorized = async ({ request, response, options, retryCount }) => {
  const canRefresh = response.status === StatusCodes.UNAUTHORIZED && retryCount === 0 && isAuthed(options)
  if (!canRefresh || !(await refreshForRequest(options))) return

  const headers = new Headers(request.headers)
  headers.set('Authorization', `Bearer ${getJwt()}`)

  return ky.retry({ request: new Request(request, { headers }) })
}

const toApiError = ({ error }) => {
  if (isHTTPError(error)) {
    return new ApiError(
      error.response.status,
      error.data?.error ?? error.response.statusText,
      error.data?.details,
      error.data?.code,
    )
  }

  return error
}

const fetchOrNetworkError = async (request) => {
  try {
    return await fetch(request)
  } catch {
    throw new NetworkError()
  }
}

const api = ky.create({
  prefix: API_BASE_URL,
  timeout: false,
  fetch: fetchOrNetworkError,
  retry: { limit: 1, methods: [] },
  hooks: {
    beforeRequest: [attachAuthorization],
    afterResponse: [retryUnauthorized],
    beforeError: [toApiError],
  },
})

export const apiRequest = async (path, { method = 'GET', body, auth = true, refreshLockHeld = false } = {}) => {
  const response = await api(path, { method, json: body, context: { auth, refreshLockHeld } })

  if (response.status === StatusCodes.NO_CONTENT) return null

  return response.json().catch(() => null)
}

export const requestSessionRotation = (path, options) =>
  withRefreshLock(async () => {
    const session = await apiRequest(path, { ...options, refreshLockHeld: true })

    setSession(session)

    return session
  })
