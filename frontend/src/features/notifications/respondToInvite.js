import { acceptInvite, declineInvite, markNotificationRead } from './api.js'
import { isStaleInviteError } from './isStaleInviteError.js'
import { INVITE_DECISIONS } from './notifications.constants.js'

const sendDecision = (inviteId, decision) =>
  decision === INVITE_DECISIONS.accept ? acceptInvite(inviteId) : declineInvite(inviteId)

const markReadQuietly = (notificationId) => markNotificationRead(notificationId).catch(() => null)

export const respondToInvite = async ({ notificationId, inviteId, decision }) => {
  try {
    const invite = await sendDecision(inviteId, decision)
    await markReadQuietly(notificationId)

    return invite
  } catch (error) {
    if (isStaleInviteError(error)) await markReadQuietly(notificationId)

    throw error
  }
}
