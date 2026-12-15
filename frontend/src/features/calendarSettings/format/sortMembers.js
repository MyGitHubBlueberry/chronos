const rank = (member) => {
  if (member.isOwner) return 0
  if (member.isMe) return 1

  return 2
}

const joinedTime = (member) => (member.joinedAt ? Date.parse(member.joinedAt) : 0)

export const sortMembers = (members) =>
  members.toSorted((first, second) => rank(first) - rank(second) || joinedTime(first) - joinedTime(second))
