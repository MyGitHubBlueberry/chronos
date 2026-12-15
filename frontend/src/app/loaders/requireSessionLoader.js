import { redirect } from 'react-router'
import { hasSession } from '../../shared/api/index.js'
import { REDIRECT_TO_PARAM, ROUTES } from '../routes.constants.js'

export const requireSessionLoader = ({ request }) => {
  if (hasSession()) return null

  const { pathname, search } = new URL(request.url)
  const params = new URLSearchParams({ [REDIRECT_TO_PARAM]: `${pathname}${search}` })

  return redirect(`${ROUTES.login}?${params}`)
}
