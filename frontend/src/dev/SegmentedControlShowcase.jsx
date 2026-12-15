import { useState } from 'react'
import SegmentedControl from '../shared/ui/SegmentedControl/SegmentedControl.jsx'
import showcaseMessages from '../locales/en/uiShowcase.json'
import {
  SHOWCASE_SECTION_STYLE,
  SHOWCASE_SEGMENTED_CONTROLS,
  SHOWCASE_SEGMENTED_STACK_STYLE,
} from './dev.constants.js'

const { segmentedControls } = showcaseMessages
const { appearance, view, disabled } = SHOWCASE_SEGMENTED_CONTROLS

const toOptions = (values, labels) => values.map((value) => ({ value, label: labels[value] }))

const SegmentedControlShowcase = () => {
  const [appearanceValue, setAppearanceValue] = useState(appearance.initial)
  const [viewValue, setViewValue] = useState(view.initial)

  return (
    <section style={SHOWCASE_SECTION_STYLE}>
      <h2>{segmentedControls.heading}</h2>
      <div style={SHOWCASE_SEGMENTED_STACK_STYLE}>
        <SegmentedControl
          legend={segmentedControls.appearance.legend}
          name={appearance.name}
          options={toOptions(appearance.values, segmentedControls.appearance.options)}
          value={appearanceValue}
          onChange={setAppearanceValue}
        />
        <SegmentedControl
          legend={segmentedControls.view.legend}
          name={view.name}
          options={toOptions(view.values, segmentedControls.view.options)}
          value={viewValue}
          onChange={setViewValue}
          hideLegend
        />
        <SegmentedControl
          legend={segmentedControls.disabled.legend}
          name={disabled.name}
          options={toOptions(disabled.values, segmentedControls.disabled.options)}
          value={disabled.initial}
          disabled
        />
      </div>
    </section>
  )
}

export default SegmentedControlShowcase
