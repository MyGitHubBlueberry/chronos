import { REDIRECT_TO_PARAM, ROUTES } from '../routes.constants.js'

export const toLoginRedirectHref = ({ pathname, search }) => {
  const params = new URLSearchParams({ [REDIRECT_TO_PARAM]: `${pathname}${search}` })

  return `${ROUTES.login}?${params}`
}
