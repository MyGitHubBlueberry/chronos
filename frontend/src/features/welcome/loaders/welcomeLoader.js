import { replace } from 'react-router'
import { requireSessionLoader } from '../../../app/loaders/requireSessionLoader.js'
import { getSessionUser } from '../../../shared/api/index.js'
import { resolveRedirectTarget } from '../../auth/redirectTarget.js'

export const welcomeLoader = (args) => {
  const loginRedirect = requireSessionLoader(args)

  if (loginRedirect) return loginRedirect

  const user = getSessionUser()

  return user?.is_region_confirmed === false ? { user } : replace(resolveRedirectTarget(args.request.url))
}
