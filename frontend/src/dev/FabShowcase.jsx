import Fab from '../shared/ui/Fab/Fab.jsx'
import { CalendarIcon } from '../shared/ui/icons/index.js'
import showcaseMessages from '../locales/en/uiShowcase.json'
import {
  SHOWCASE_FAB_FRAME_STYLE,
  SHOWCASE_FAB_LIFTED_FRAME_STYLE,
  SHOWCASE_FAB_TAB_BAR_STYLE,
  SHOWCASE_ROW_STYLE,
  SHOWCASE_SECTION_STYLE,
} from './dev.constants.js'

const { fab } = showcaseMessages

const FabShowcase = () => (
  <section style={SHOWCASE_SECTION_STYLE}>
    <h2>{fab.heading}</h2>
    <p className="text-footnote">{fab.hint}</p>
    <div style={SHOWCASE_ROW_STYLE}>
      <div style={SHOWCASE_FAB_FRAME_STYLE}>
        <h3>{fab.default}</h3>
        <Fab label={fab.addEvent} />
      </div>
      <div style={SHOWCASE_FAB_LIFTED_FRAME_STYLE}>
        <h3>{fab.lifted}</h3>
        <Fab label={fab.newCalendar} icon={<CalendarIcon />} />
        <div style={SHOWCASE_FAB_TAB_BAR_STYLE} />
      </div>
    </div>
  </section>
)

export default FabShowcase
