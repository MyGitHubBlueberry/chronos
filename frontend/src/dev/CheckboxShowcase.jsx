import { useState } from 'react'
import Checkbox from '../shared/ui/Checkbox/Checkbox.jsx'
import showcaseMessages from '../locales/en/uiShowcase.json'
import { SHOWCASE_LIST_STYLE, SHOWCASE_SECTION_STYLE } from './dev.constants.js'

const { checkboxes } = showcaseMessages

const CheckboxShowcase = () => {
  const [isAllDay, setIsAllDay] = useState(false)
  const [remindMe, setRemindMe] = useState(true)

  return (
    <section style={SHOWCASE_SECTION_STYLE}>
      <h2>{checkboxes.heading}</h2>
      <div style={SHOWCASE_LIST_STYLE}>
        <Checkbox label={checkboxes.allDay} checked={isAllDay} onChange={(event) => setIsAllDay(event.target.checked)} />
        <Checkbox
          label={checkboxes.remind.label}
          description={checkboxes.remind.description}
          checked={remindMe}
          onChange={(event) => setRemindMe(event.target.checked)}
        />
        <Checkbox label={checkboxes.private.label} description={checkboxes.private.description} />
        <Checkbox label={checkboxes.disabledOff} disabled />
        <Checkbox label={checkboxes.disabledOn} defaultChecked disabled />
      </div>
    </section>
  )
}

export default CheckboxShowcase
