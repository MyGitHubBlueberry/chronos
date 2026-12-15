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

export const SHOWCASE_SEARCH_FIELD_STYLE = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--spacing-md)',
  maxInlineSize: '420px',
}

export const SHOWCASE_MEMBER_LIST_STYLE = {
  display: 'flex',
  flexDirection: 'column',
  padding: 0,
  listStyle: 'none',
}

export const SHOWCASE_MEMBER_ROW_STYLE = {
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--spacing-md)',
  minBlockSize: '44px',
}

export const SHOWCASE_CARD_GRID_STYLE = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
  gap: 'var(--spacing-md)',
}

export const SHOWCASE_CARD_TITLE_STYLE = {
  display: 'block',
  fontSize: 'var(--font-size-subheadline)',
  fontWeight: 'var(--font-weight-semibold)',
  lineHeight: 'var(--line-height-base)',
}

export const SHOWCASE_CARD_META_STYLE = {
  display: 'block',
  marginBlockStart: 'var(--spacing-xs)',
  color: 'var(--color-text-secondary)',
  fontSize: 'var(--font-size-footnote)',
}

export const SHOWCASE_CARD_ACCENTS = {
  work: '#5856d6',
  family: 'var(--color-warning)',
  event: 'var(--color-success)',
}

const SHOWCASE_AVATAR_SVG = [
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'>",
  "<defs><linearGradient id='b' x1='0' y1='0' x2='0' y2='1'>",
  "<stop offset='0' stop-color='#64d2ff'/><stop offset='1' stop-color='#0a84ff'/>",
  '</linearGradient></defs>',
  "<rect width='64' height='64' fill='url(#b)'/>",
  "<circle cx='32' cy='27' r='11' fill='#f2c9a5'/>",
  "<path d='M21 25c0-9 5-14 11-14s11 5 11 14c-2-4-6-6-11-6s-9 2-11 6z' fill='#3a2a22'/>",
  "<path d='M10 64c2-13 11-20 22-20s20 7 22 20z' fill='#ff9f0a'/>",
  '</svg>',
].join('')

export const SHOWCASE_AVATAR_IMAGE = `data:image/svg+xml,${encodeURIComponent(SHOWCASE_AVATAR_SVG)}`

export const SHOWCASE_AVATAR_BROKEN_IMAGE = 'data:image/png;base64,broken'

export const SHOWCASE_FAB_FRAME_STYLE = {
  '--fab-position': 'absolute',
  position: 'relative',
  flex: '1 1 280px',
  blockSize: '220px',
  padding: 'var(--spacing-lg)',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-lg)',
  backgroundColor: 'var(--color-background)',
}

export const SHOWCASE_FAB_TAB_BAR_HEIGHT = '49px'

export const SHOWCASE_FAB_LIFTED_FRAME_STYLE = {
  ...SHOWCASE_FAB_FRAME_STYLE,
  '--fab-offset-bottom': SHOWCASE_FAB_TAB_BAR_HEIGHT,
}

export const SHOWCASE_FAB_TAB_BAR_STYLE = {
  position: 'absolute',
  insetInline: 0,
  insetBlockEnd: 0,
  blockSize: SHOWCASE_FAB_TAB_BAR_HEIGHT,
  borderBlockStart: '1px solid var(--color-border)',
  borderEndStartRadius: 'var(--radius-lg)',
  borderEndEndRadius: 'var(--radius-lg)',
  backgroundColor: 'var(--color-surface)',
}

export const SHOWCASE_SHEET_LIST_STYLE = {
  margin: 0,
  padding: 0,
  listStyle: 'none',
}

export const SHOWCASE_SHEET_OPTION_STYLE = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 'var(--spacing-md)',
  inlineSize: '100%',
  minBlockSize: '44px',
  padding: 0,
  border: 0,
  borderBlockEnd: '1px solid var(--color-border)',
  backgroundColor: 'transparent',
  color: 'var(--color-text-primary)',
  textAlign: 'start',
  cursor: 'pointer',
}

export const SHOWCASE_SHEET_CHECK_STYLE = {
  color: 'var(--color-accent)',
}

export const SHOWCASE_DISCLOSURE_STACK_STYLE = {
  display: 'flex',
  flexDirection: 'column',
  maxInlineSize: '480px',
}

export const SHOWCASE_DISCLOSURE_EXCLUSIVE_NAME = 'showcase-calendar-settings'

export const SHOWCASE_DIALOGS = {
  confirm: 'confirm',
  form: 'form',
  locked: 'locked',
}

export const SHOWCASE_SEGMENTED_STACK_STYLE = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--spacing-xl)',
  maxInlineSize: '420px',
}

export const SHOWCASE_SEGMENTED_CONTROLS = {
  appearance: { name: 'showcase-appearance', values: ['system', 'light', 'dark'], initial: 'system' },
  view: { name: 'showcase-calendar-view', values: ['day', 'week', 'month'], initial: 'week' },
  disabled: { name: 'showcase-week-start', values: ['monday', 'sunday'], initial: 'monday' },
}
