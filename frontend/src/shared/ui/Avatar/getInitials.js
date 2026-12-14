import { AVATAR_INITIALS_LIMIT, AVATAR_NAME_SEPARATOR } from './Avatar.constants.js'

export const getInitials = (name) =>
  (name ?? '')
    .trim()
    .split(AVATAR_NAME_SEPARATOR)
    .filter(Boolean)
    .slice(0, AVATAR_INITIALS_LIMIT)
    .map((word) => Array.from(word)[0])
    .join('')
    .toLocaleUpperCase()
