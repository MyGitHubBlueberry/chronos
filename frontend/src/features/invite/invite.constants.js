export const INVITE_TOKEN_PARAM = 'token'

export const INVITE_INTENT_FIELD = 'intent'

export const INVITE_TYPE_FIELD = 'type'

export const INVITE_TYPES = Object.freeze({
  directInvite: 'DirectInvite',
  joinLink: 'JoinLink',
})

export const INVITE_INTENTS = Object.freeze({
  join: 'join',
  reject: 'reject',
})

export const INVITE_STATUSES = Object.freeze({
  pending: 'pending',
  accepting: 'accepting',
  accepted: 'accepted',
  joined: 'joined',
  declined: 'declined',
  expired: 'expired',
  invalid: 'invalid',
  forbidden: 'forbidden',
  network: 'network',
})
