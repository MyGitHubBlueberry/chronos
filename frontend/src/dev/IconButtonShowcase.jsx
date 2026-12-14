import { useState } from 'react'
import IconButton from '../shared/ui/IconButton/IconButton.jsx'
import { ICON_BUTTON_SIZES, ICON_BUTTON_VARIANTS } from '../shared/ui/IconButton/IconButton.constants.js'
import {
  ArchiveIcon,
  BellIcon,
  BellSlashIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  GearIcon,
  PencilIcon,
  PlusIcon,
  SearchIcon,
  StarFilledIcon,
  StarIcon,
  TrashIcon,
} from '../shared/ui/icons/index.js'
import showcaseMessages from '../locales/en/uiShowcase.json'
import { SHOWCASE_ROW_STYLE, SHOWCASE_SECTION_STYLE } from './dev.constants.js'

const { iconButtons } = showcaseMessages
const { labels } = iconButtons

const IconButtonShowcase = () => {
  const [isFavorite, setIsFavorite] = useState(true)
  const [isMuted, setIsMuted] = useState(false)
  const [isStarred, setIsStarred] = useState(false)

  return (
    <section style={SHOWCASE_SECTION_STYLE}>
      <h2>{iconButtons.heading}</h2>
      <p className="text-footnote">{iconButtons.hint}</p>
      <h3>{iconButtons.plain}</h3>
      <div style={SHOWCASE_ROW_STYLE}>
        <IconButton label={labels.search} icon={<SearchIcon />} />
        <IconButton label={labels.addEvent} icon={<PlusIcon />} />
        <IconButton label={labels.edit} icon={<PencilIcon />} />
        <IconButton label={labels.archive} icon={<ArchiveIcon />} />
        <IconButton label={labels.settings} icon={<GearIcon />} />
      </div>
      <h3>{iconButtons.small}</h3>
      <div style={SHOWCASE_ROW_STYLE}>
        <IconButton size={ICON_BUTTON_SIZES.sm} label={labels.previous} icon={<ChevronLeftIcon />} />
        <IconButton size={ICON_BUTTON_SIZES.sm} label={labels.next} icon={<ChevronRightIcon />} />
        <IconButton size={ICON_BUTTON_SIZES.sm} label={labels.edit} icon={<PencilIcon />} />
        <IconButton size={ICON_BUTTON_SIZES.sm} label={labels.delete} icon={<TrashIcon />} />
      </div>
      <h3>{iconButtons.filled}</h3>
      <div style={SHOWCASE_ROW_STYLE}>
        <IconButton variant={ICON_BUTTON_VARIANTS.filled} label={labels.addEvent} icon={<PlusIcon />} />
        <IconButton variant={ICON_BUTTON_VARIANTS.filled} label={labels.settings} icon={<GearIcon />} />
        <IconButton
          variant={ICON_BUTTON_VARIANTS.filled}
          size={ICON_BUTTON_SIZES.sm}
          label={labels.previous}
          icon={<ChevronLeftIcon />}
        />
        <IconButton
          variant={ICON_BUTTON_VARIANTS.filled}
          size={ICON_BUTTON_SIZES.sm}
          label={labels.next}
          icon={<ChevronRightIcon />}
        />
      </div>
      <h3>{iconButtons.toggle}</h3>
      <div style={SHOWCASE_ROW_STYLE}>
        <IconButton
          label={labels.favorite}
          icon={isFavorite ? <StarFilledIcon /> : <StarIcon />}
          pressed={isFavorite}
          onClick={() => setIsFavorite((value) => !value)}
        />
        <IconButton
          label={labels.mute}
          icon={isMuted ? <BellSlashIcon /> : <BellIcon />}
          pressed={isMuted}
          onClick={() => setIsMuted((value) => !value)}
        />
        <IconButton
          variant={ICON_BUTTON_VARIANTS.filled}
          label={labels.pinned}
          icon={isStarred ? <StarFilledIcon /> : <StarIcon />}
          pressed={isStarred}
          onClick={() => setIsStarred((value) => !value)}
        />
        <IconButton
          size={ICON_BUTTON_SIZES.sm}
          label={labels.favorite}
          icon={isFavorite ? <StarFilledIcon /> : <StarIcon />}
          pressed={isFavorite}
          onClick={() => setIsFavorite((value) => !value)}
        />
      </div>
      <h3>{iconButtons.disabled}</h3>
      <div style={SHOWCASE_ROW_STYLE}>
        <IconButton label={labels.delete} icon={<TrashIcon />} disabled />
        <IconButton variant={ICON_BUTTON_VARIANTS.filled} label={labels.settings} icon={<GearIcon />} disabled />
        <IconButton label={labels.favorite} icon={<StarFilledIcon />} pressed disabled />
      </div>
    </section>
  )
}

export default IconButtonShowcase
