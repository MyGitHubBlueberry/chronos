import { data } from 'react-router'
import { StatusCodes } from 'http-status-codes'
import { ApiError } from '../../../shared/api/index.js'
import { toFormError } from '../../../shared/forms/index.js'
import { acceptInvite, declineInvite, joinViaLink } from '../api.js'
import { INVITE_INTENT_FIELD, INVITE_INTENTS, INVITE_TOKEN_PARAM, INVITE_TYPE_FIELD, INVITE_TYPES } from '../invite.constants.js'

const ERROR_KEYS_BY_STATUS = {
  [StatusCodes.CONFLICT]: 'conflict',
  [StatusCodes.BAD_REQUEST]: 'expired',
  [StatusCodes.FORBIDDEN]: 'forbidden',
}

export const inviteRespondAction = async ({ request }) => {
  const formData = await request.formData()
  const token = formData.get(INVITE_TOKEN_PARAM)
  const intent = formData.get(INVITE_INTENT_FIELD)
  const type = formData.get(INVITE_TYPE_FIELD)

  try {
    if (type === INVITE_TYPES.joinLink) {
      await joinViaLink(token)
      return data({ joined: true })
    }

    await (intent === INVITE_INTENTS.reject ? declineInvite : acceptInvite)(token)
    return null
  } catch (error) {
    if (!(error instanceof ApiError)) throw error

    const { formError, status } = toFormError(error, ERROR_KEYS_BY_STATUS)
    return data({ formError }, { status })
  }
}
