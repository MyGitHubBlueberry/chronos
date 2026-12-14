import { useState } from 'react'
import Switch from '../shared/ui/Switch/Switch.jsx'
import showcaseMessages from '../locales/en/uiShowcase.json'
import { SHOWCASE_LIST_STYLE, SHOWCASE_SECTION_STYLE } from './dev.constants.js'

const { switches } = showcaseMessages

const SwitchShowcase = () => {
  const [notificationsOn, setNotificationsOn] = useState(true)
  const [weekNumbersOn, setWeekNumbersOn] = useState(false)

  return (
    <section style={SHOWCASE_SECTION_STYLE}>
      <h2>{switches.heading}</h2>
      <div style={SHOWCASE_LIST_STYLE}>
        <Switch
          label={switches.notifications}
          checked={notificationsOn}
          onChange={(event) => setNotificationsOn(event.target.checked)}
        />
        <Switch
          label={switches.weekNumbers}
          checked={weekNumbersOn}
          onChange={(event) => setWeekNumbersOn(event.target.checked)}
        />
        <Switch label={switches.declined} defaultChecked />
        <Switch label={switches.disabledOff} disabled />
        <Switch label={switches.disabledOn} defaultChecked disabled />
      </div>
    </section>
  )
}

export default SwitchShowcase
