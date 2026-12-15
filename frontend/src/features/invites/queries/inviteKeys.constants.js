export const inviteKeys = Object.freeze({
  preview: (token) => ['invites', 'preview', token],
})

export const inviteMutationKeys = Object.freeze({
  join: ['invites', 'join'],
  decline: ['invites', 'decline'],
})
