import { EVENT_AWARE_STATUS_KINDS, INVITE_STATUS_COPY_FIELDS as FIELDS } from './invites.constants.js'

export const toInviteStatusCopyKeys = (kind, isEvent) => {
  const useEventCopy = isEvent && EVENT_AWARE_STATUS_KINDS.includes(kind)

  return {
    title: `status.${kind}.${useEventCopy ? FIELDS.eventTitle : FIELDS.title}`,
    body: `status.${kind}.${useEventCopy ? FIELDS.eventBody : FIELDS.body}`,
  }
}
