import { CALENDAR_GRID_JUMP_KEYS, CALENDAR_GRID_KEYS } from '../calendarView.constants.js'
import { DAYS_IN_WEEK } from './dates.constants.js'

export const monthGridTargetIndex = ({ key, altKey, shiftKey, ctrlKey, metaKey }, index, cellCount, isRtl) => {
  const isGridJump = ctrlKey || metaKey
  if (altKey || shiftKey || (isGridJump && !CALENDAR_GRID_JUMP_KEYS.includes(key))) return null

  const rowStart = index - (index % DAYS_IN_WEEK)
  const step = isRtl ? -1 : 1
  const targets = {
    [CALENDAR_GRID_KEYS.left]: index - step,
    [CALENDAR_GRID_KEYS.right]: index + step,
    [CALENDAR_GRID_KEYS.up]: index - DAYS_IN_WEEK,
    [CALENDAR_GRID_KEYS.down]: index + DAYS_IN_WEEK,
    [CALENDAR_GRID_KEYS.home]: isGridJump ? 0 : rowStart,
    [CALENDAR_GRID_KEYS.end]: isGridJump ? cellCount - 1 : rowStart + DAYS_IN_WEEK - 1,
  }
  const target = targets[key]

  return target === undefined || target < 0 || target >= cellCount ? null : target
}
