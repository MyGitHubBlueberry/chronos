import { INVITE_TOKEN_PARAM, INVITE_TOKEN_PATTERN } from './invites.constants.js'

export const isInviteToken = (value) => typeof value === 'string' && INVITE_TOKEN_PATTERN.test(value)

export const readInviteHash = (hash) => {
  const params = new URLSearchParams(hash.replace(/^#/, ''))
  const raw = params.get(INVITE_TOKEN_PARAM)?.trim()

  return { hasToken: params.has(INVITE_TOKEN_PARAM), token: isInviteToken(raw) ? raw : null }
}

export const readInviteToken = (hash) => readInviteHash(hash).token
