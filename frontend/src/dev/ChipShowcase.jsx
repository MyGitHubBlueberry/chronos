import { useState } from 'react'
import Chip from '../shared/ui/Chip/Chip.jsx'
import showcaseMessages from '../locales/en/uiShowcase.json'
import {
  SHOWCASE_CHIP_CATEGORIES,
  SHOWCASE_INITIAL_CATEGORY_IDS,
  SHOWCASE_INITIAL_NOTIFICATION_TYPE,
  SHOWCASE_NOTIFICATION_TYPES,
  SHOWCASE_ROW_STYLE,
  SHOWCASE_SECTION_STYLE,
  SHOWCASE_STATE_CHIP,
} from './dev.constants.js'

const { chips } = showcaseMessages
const { labels } = chips

const ChipShowcase = () => {
  const [categoryIds, setCategoryIds] = useState(SHOWCASE_INITIAL_CATEGORY_IDS)
  const [notificationType, setNotificationType] = useState(SHOWCASE_INITIAL_NOTIFICATION_TYPE)

  const toggleCategory = (id) =>
    setCategoryIds((ids) => (ids.includes(id) ? ids.filter((value) => value !== id) : [...ids, id]))

  return (
    <section style={SHOWCASE_SECTION_STYLE}>
      <h2>{chips.heading}</h2>
      <h3>{chips.categories}</h3>
      <div style={SHOWCASE_ROW_STYLE}>
        {SHOWCASE_CHIP_CATEGORIES.map(({ id, color, count }) => (
          <Chip
            key={id}
            color={color}
            count={count}
            selected={categoryIds.includes(id)}
            onClick={() => toggleCategory(id)}
          >
            {labels[id]}
          </Chip>
        ))}
      </div>
      <h3>{chips.notificationTypes}</h3>
      <div style={SHOWCASE_ROW_STYLE}>
        {SHOWCASE_NOTIFICATION_TYPES.map(({ id, count }) => (
          <Chip key={id} count={count} selected={notificationType === id} onClick={() => setNotificationType(id)}>
            {labels[id]}
          </Chip>
        ))}
      </div>
      <h3>{chips.states}</h3>
      <div style={SHOWCASE_ROW_STYLE}>
        <Chip selected={false}>{chips.unselected}</Chip>
        <Chip selected>{chips.selected}</Chip>
        <Chip selected={false} color={SHOWCASE_STATE_CHIP.color} count={SHOWCASE_STATE_CHIP.count}>
          {chips.unselected}
        </Chip>
        <Chip selected color={SHOWCASE_STATE_CHIP.color} count={SHOWCASE_STATE_CHIP.count}>
          {chips.selected}
        </Chip>
        <Chip selected={false} color={SHOWCASE_STATE_CHIP.color} disabled>
          {chips.disabled}
        </Chip>
        <Chip selected color={SHOWCASE_STATE_CHIP.color} count={SHOWCASE_STATE_CHIP.count} disabled>
          {chips.disabledSelected}
        </Chip>
      </div>
    </section>
  )
}

export default ChipShowcase
