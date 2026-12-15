import { ApiError, NetworkError } from '../../../shared/api/index.js'
import { UNREACHABLE_SERVER_STATUSES } from '../../../shared/forms/forms.constants.js'
import { previewInvite } from '../api.js'
import { INVITE_STATUSES, INVITE_TOKEN_PARAM } from '../invite.constants.js'

const readToken = (request) =>
  new URL(request.url).searchParams.get(INVITE_TOKEN_PARAM) ??
  new URLSearchParams(window.location.hash.slice(1)).get(INVITE_TOKEN_PARAM)

const isServerUnreachable = (error) =>
  error instanceof NetworkError || UNREACHABLE_SERVER_STATUSES.includes(error.status)

export const invitePreviewLoader = async ({ request }) => {
  const token = readToken(request)
  if (!token) return { status: INVITE_STATUSES.invalid }

  try {
    const invite = await previewInvite(token)
    return { ...invite, token }
  } catch (error) {
    if (!(error instanceof ApiError)) throw error
    if (isServerUnreachable(error)) return { status: INVITE_STATUSES.network, token }

    return { status: INVITE_STATUSES.invalid }
  }
}
