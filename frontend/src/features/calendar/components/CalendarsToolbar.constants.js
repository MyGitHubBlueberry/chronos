import { ArchiveIcon, EyeIcon, StarFilledIcon, StarIcon } from '../../../shared/ui/icons/index.js'
import { CALENDAR_FILTERS } from '../calendar.constants.js'

export const CALENDARS_TOOLBAR_TOGGLES = Object.freeze([
  {
    name: CALENDAR_FILTERS.favoritesOnly,
    labelKey: 'toolbar.favoritesOnly',
    chipLabelKey: 'toolbar.favoritesChip',
    Icon: StarIcon,
    PressedIcon: StarFilledIcon,
  },
  {
    name: CALENDAR_FILTERS.showHidden,
    labelKey: 'toolbar.showHidden',
    chipLabelKey: 'toolbar.hiddenChip',
    Icon: EyeIcon,
  },
  {
    name: CALENDAR_FILTERS.showArchived,
    labelKey: 'toolbar.showArchived',
    chipLabelKey: 'toolbar.archivedChip',
    Icon: ArchiveIcon,
  },
])
