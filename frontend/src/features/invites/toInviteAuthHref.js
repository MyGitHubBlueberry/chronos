import { REDIRECT_TO_PARAM, ROUTES } from '../../app/routes.constants.js'

export const toInviteAuthHref = (pathname) => `${pathname}?${new URLSearchParams({ [REDIRECT_TO_PARAM]: ROUTES.invite })}`
