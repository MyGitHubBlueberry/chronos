import {
  ArchiveIcon,
  BellIcon,
  BellSlashIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  DoorOpenIcon,
  EnvelopeIcon,
  EnvelopeOpenIcon,
  EyeSlashIcon,
  EyedropperIcon,
  GearIcon,
  ICON_SIZES,
  ICON_STROKE_WIDTHS,
  LockResetIcon,
  MailBadgeIcon,
  PencilIcon,
  PersonIcon,
  PlusIcon,
  SearchIcon,
  ShieldEnvelopeIcon,
  StarFilledIcon,
  StarIcon,
  TrashIcon,
  VerifiedIcon,
  XMarkIcon,
} from '../shared/ui/icons/index.js'

export const DEV_ROUTES = {
  ui: '/dev/ui',
}

export const SHOWCASE_ICONS = [
  { name: 'calendar', Icon: CalendarIcon },
  { name: 'bell', Icon: BellIcon },
  { name: 'bell-slash', Icon: BellSlashIcon },
  { name: 'gear', Icon: GearIcon },
  { name: 'star', Icon: StarIcon },
  { name: 'star-filled', Icon: StarFilledIcon },
  { name: 'eye-slash', Icon: EyeSlashIcon },
  { name: 'archive', Icon: ArchiveIcon },
  { name: 'plus', Icon: PlusIcon },
  { name: 'search', Icon: SearchIcon },
  { name: 'pencil', Icon: PencilIcon },
  { name: 'trash', Icon: TrashIcon },
  { name: 'check', Icon: CheckIcon },
  { name: 'x-mark', Icon: XMarkIcon },
  { name: 'chevron-down', Icon: ChevronDownIcon },
  { name: 'chevron-right', Icon: ChevronRightIcon },
  { name: 'chevron-left', Icon: ChevronLeftIcon },
  { name: 'eyedropper', Icon: EyedropperIcon },
  { name: 'door-open', Icon: DoorOpenIcon },
  { name: 'envelope', Icon: EnvelopeIcon },
  { name: 'envelope-open', Icon: EnvelopeOpenIcon },
  { name: 'person', Icon: PersonIcon },
  { name: 'mail-badge', Icon: MailBadgeIcon },
  { name: 'verified', Icon: VerifiedIcon },
  { name: 'lock-reset', Icon: LockResetIcon },
  { name: 'shield-envelope', Icon: ShieldEnvelopeIcon },
]

export const SHOWCASE_AUTH_ICON_NAMES = ['mail-badge', 'verified', 'lock-reset', 'shield-envelope']

export const SHOWCASE_ICON_SIZES = [ICON_SIZES.small, ICON_SIZES.regular, ICON_SIZES.large]

export const SHOWCASE_HERO_ICON = {
  size: ICON_SIZES.hero,
  strokeWidth: ICON_STROKE_WIDTHS.hero,
}

export const SHOWCASE_CHIP_CATEGORIES = [
  { id: 'work', color: '#5856d6', count: 12 },
  { id: 'personal', color: 'var(--color-success)', count: 4 },
  { id: 'family', color: 'var(--color-warning)', count: 7 },
  { id: 'health', color: 'var(--color-error)' },
  { id: 'travel', color: 'var(--color-info)', count: 2 },
]

export const SHOWCASE_INITIAL_CATEGORY_IDS = ['work', 'family']

export const SHOWCASE_NOTIFICATION_TYPES = [
  { id: 'all', count: 18 },
  { id: 'invites', count: 3 },
  { id: 'reminders', count: 9 },
  { id: 'updates', count: 6 },
]

export const SHOWCASE_INITIAL_NOTIFICATION_TYPE = 'all'

export const SHOWCASE_STATE_CHIP = {
  color: 'var(--color-success)',
  count: 5,
}

export const SHOWCASE_SECTION_STYLE = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--spacing-lg)',
}

export const SHOWCASE_ROW_STYLE = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 'var(--spacing-md)',
}

export const SHOWCASE_LIST_STYLE = {
  display: 'flex',
  flexDirection: 'column',
  maxInlineSize: '420px',
}

export const SHOWCASE_AUTH_TABS_CARD_STYLE = {
  maxInlineSize: '360px',
  padding: 'var(--spacing-xl) var(--spacing-lg)',
  borderRadius: 'var(--radius-xl)',
  backgroundColor: 'var(--color-surface)',
}
