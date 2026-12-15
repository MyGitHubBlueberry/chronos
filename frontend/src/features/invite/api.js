import { apiRequest } from '../../shared/api/index.js'
import { INVITE_API_PATHS } from './inviteApi.constants.js'

export const previewInvite = (token) =>
  apiRequest(INVITE_API_PATHS.preview(token), {
    method: 'GET',
    auth: false,
  })

export const acceptInvite = (token) =>
  apiRequest(INVITE_API_PATHS.accept, {
    method: 'POST',
    body: { token },
  })

export const declineInvite = (token) =>
  apiRequest(INVITE_API_PATHS.decline, {
    method: 'POST',
    body: { token },
  })

export const joinViaLink = (token) =>
  apiRequest(INVITE_API_PATHS.joinViaLink(token), {
    method: 'POST',
  })
