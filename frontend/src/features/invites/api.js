import { apiRequest } from '../../shared/api/index.js'
import { INVITE_TYPES } from './invites.constants.js'
import { INVITES_API_PATHS } from './invitesApi.constants.js'

export const getInvitePreview = (token) => apiRequest(INVITES_API_PATHS.preview(token), { auth: false })

const joinWithLink = (token) => apiRequest(INVITES_API_PATHS.join(token), { method: 'POST' })

const acceptDirectInvite = (token) => apiRequest(INVITES_API_PATHS.accept, { method: 'POST', body: { token } })

export const joinInvite = ({ token, type }) =>
  type === INVITE_TYPES.joinLink ? joinWithLink(token) : acceptDirectInvite(token)

export const declineInvite = (token) => apiRequest(INVITES_API_PATHS.decline, { method: 'POST', body: { token } })
