import { ROUTES } from '../../app/routes.constants.js'
import { INVITE_TOKEN_PARAM } from './invites.constants.js'

export const toInviteHref = (token) => `${ROUTES.invite}#${new URLSearchParams({ [INVITE_TOKEN_PARAM]: token })}`
