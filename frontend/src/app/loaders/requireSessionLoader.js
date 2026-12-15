import { redirect } from 'react-router'
import { hasSession } from '../../shared/api/index.js'
import { toLoginRedirectHref } from './toLoginRedirectHref.js'

export const requireSessionLoader = ({ request }) => {
  if (hasSession()) return null

  return redirect(toLoginRedirectHref(new URL(request.url)))
}
