import { expireSession, hasLiveSession, onRefreshTokenRemoved, onSessionExpired } from '../../shared/api/index.js'
import { resetQueryCache } from '../../shared/query/index.js'
import { toLoginRedirectHref } from '../loaders/toLoginRedirectHref.js'
import { ROUTES } from '../routes.constants.js'
import { GET_FORM_METHOD, GUEST_PATHS } from './routing.constants.js'

const isSubmitting = ({ formMethod }) => Boolean(formMethod) && formMethod.toUpperCase() !== GET_FORM_METHOD

const resolveTarget = ({ navigation, location }) =>
  isSubmitting(navigation) ? location : (navigation.location ?? location)

const isLoggingOut = ({ navigation }) => navigation.location?.pathname === ROUTES.logout

const redirectToLogin = (router) => {
  const target = resolveTarget(router.state)

  if (isLoggingOut(router.state) || target.pathname === ROUTES.logout || GUEST_PATHS.includes(target.pathname)) return

  router.navigate(toLoginRedirectHref(target), { replace: true }).then(resetQueryCache)
}

export const redirectToLoginOnSessionExpiry = (router) => {
  onRefreshTokenRemoved(() => {
    if (hasLiveSession()) expireSession()
  })

  return onSessionExpired(() => redirectToLogin(router))
}
