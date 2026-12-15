import { ArchiveIcon, BellSlashIcon, EyeSlashIcon, ICON_SIZES, ICON_STROKE_WIDTHS, PersonIcon } from '../../../shared/ui/icons/index.js'

export const CALENDAR_CARD_META_ICON = Object.freeze({
  size: ICON_SIZES.small,
  strokeWidth: ICON_STROKE_WIDTHS.small,
})

export const CALENDAR_CARD_META = Object.freeze({
  hidden: { key: 'hidden', labelKey: 'card.hidden', Icon: EyeSlashIcon },
  archived: { key: 'archived', labelKey: 'card.archived', Icon: ArchiveIcon },
  muted: { key: 'muted', labelKey: 'card.muted', Icon: BellSlashIcon },
  default: { key: 'default', labelKey: 'card.default' },
  holidays: { key: 'holidays', labelKey: 'card.holidays' },
  shared: { key: 'shared', labelKey: 'card.shared' },
  members: { key: 'members', labelKey: 'card.members', Icon: PersonIcon },
})
