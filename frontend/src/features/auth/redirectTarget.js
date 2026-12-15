import { REDIRECT_TO_PARAM, ROUTES } from '../../app/routes.constants.js'
import { REDIRECT_PLACEHOLDER_ORIGIN } from './auth.constants.js'

const parseSameOriginPath = (target) => {
  if (!target?.startsWith('/') || target.startsWith('//') || target.startsWith('/\\')) return null

  const url = new URL(target, REDIRECT_PLACEHOLDER_ORIGIN)
  return url.origin === REDIRECT_PLACEHOLDER_ORIGIN ? `${url.pathname}${url.search}${url.hash}` : null
}

export const readRedirectTarget = (search) => parseSameOriginPath(new URLSearchParams(search).get(REDIRECT_TO_PARAM))

export const resolveRedirectTarget = (requestUrl, fallback = ROUTES.calendars) =>
  readRedirectTarget(new URL(requestUrl).search) ?? fallback

export const withRedirectTarget = (pathname, search, extraParams = {}) => {
  const target = readRedirectTarget(search)
  const params = new URLSearchParams({ ...extraParams, ...(target ? { [REDIRECT_TO_PARAM]: target } : {}) })
  const query = params.toString()

  return query ? `${pathname}?${query}` : pathname
}

export const isInviteRedirect = (search) => {
  const target = readRedirectTarget(search)

  return target !== null && new URL(target, REDIRECT_PLACEHOLDER_ORIGIN).pathname === ROUTES.invite
}
