import ky, { isHTTPError } from 'ky'
import { StatusCodes } from 'http-status-codes'
import { API_BASE_URL } from './api.constants.js'
import { ApiError } from './ApiError.js'
import { API_PATHS } from './apiPaths.constants.js'
import { NetworkError } from './NetworkError.js'
import { clearSession, getJwt, getRefreshToken, setSession } from './session.js'

const refreshState = { pending: null }

const isAuthed = (options) => options.context.auth !== false

function attachAuthorization({ request, options }) {
  const jwt = getJwt()
  if (isAuthed(options) && jwt) request.headers.set('Authorization', `Bearer ${jwt}`)
}

async function refreshSession() {
  const token = getRefreshToken()

  if (!token) {
    clearSession()
    return false
  }

  try {
    setSession(await api.post(API_PATHS.refreshJwt, { json: { token }, context: { auth: false } }).json())
    return true
  } catch (error) {
    if (error instanceof NetworkError) throw error

    clearSession()
    return false
  }
}

function refreshOnce() {
  refreshState.pending ??= refreshSession().finally(() => {
    refreshState.pending = null
  })
  return refreshState.pending
}

async function retryUnauthorized({ request, response, options, retryCount }) {
  const canRefresh = response.status === StatusCodes.UNAUTHORIZED && retryCount === 0 && isAuthed(options)
  if (!canRefresh || !(await refreshOnce())) return

  const headers = new Headers(request.headers)
  headers.set('Authorization', `Bearer ${getJwt()}`)

  return ky.retry({ request: new Request(request, { headers }) })
}

function toApiError({ error }) {
  if (isHTTPError(error)) {
    return new ApiError(error.response.status, error.data?.error ?? error.response.statusText, error.data?.details)
  }

  return error
}

async function fetchOrNetworkError(request) {
  try {
    return await fetch(request)
  } catch {
    throw new NetworkError()
  }
}

/* limit 1 with no retryable methods: ky never auto-retries, but the forced ky.retry() above is still allowed once (limit 0 would reject it) */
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

export async function apiRequest(path, { method = 'GET', body, auth = true } = {}) {
  const response = await api(path, { method, json: body, context: { auth } })

  if (response.status === StatusCodes.NO_CONTENT) return null

  return response.json().catch(() => null)
}
