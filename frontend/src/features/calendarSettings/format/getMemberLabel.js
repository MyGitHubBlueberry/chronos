import { formatSettingsDate } from './formatSettingsDate.js'

const fallbackLabel = (member, t) => {
  if (member.isOwner) return t('members.unnamedOwner')

  const joined = formatSettingsDate(member.joinedAt)

  return joined ? t('members.unnamedMemberJoined', { date: joined }) : t('members.unnamedMember')
}

export const getMemberLabel = (member, t) => member.displayName || member.login || fallbackLabel(member, t)
