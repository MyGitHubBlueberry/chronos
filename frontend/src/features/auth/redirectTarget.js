import { REDIRECT_TO_PARAM, ROUTES } from '../../app/routes.constants.js'
import { REDIRECT_PLACEHOLDER_ORIGIN } from './auth.constants.js'

const parseSameOriginPath = (target) => {
  if (!target?.startsWith('/') || target.startsWith('//') || target.startsWith('/\\')) return null

  const url = new URL(target, REDIRECT_PLACEHOLDER_ORIGIN)
  return url.origin === REDIRECT_PLACEHOLDER_ORIGIN ? `${url.pathname}${url.search}${url.hash}` : null
}

export const resolveRedirectTarget = (requestUrl) =>
  parseSameOriginPath(new URL(requestUrl).searchParams.get(REDIRECT_TO_PARAM)) ?? ROUTES.calendars
