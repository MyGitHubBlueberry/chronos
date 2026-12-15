export const getMemberActions = (capabilities, member) => ({
  canEditPermissions: capabilities.canManageMembers && !member.isOwner && !member.isMe,
  canRemove: capabilities.canManageMembers && !member.isOwner && !member.isMe,
})
