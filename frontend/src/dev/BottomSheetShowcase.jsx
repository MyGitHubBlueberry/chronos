import { useState } from 'react'
import BottomSheet from '../shared/ui/BottomSheet/BottomSheet.jsx'
import Button from '../shared/ui/Button/Button.jsx'
import { CheckIcon, ICON_SIZES } from '../shared/ui/icons/index.js'
import showcaseMessages from '../locales/en/uiShowcase.json'
import {
  SHOWCASE_ROW_STYLE,
  SHOWCASE_SECTION_STYLE,
  SHOWCASE_SHEET_CHECK_STYLE,
  SHOWCASE_SHEET_LIST_STYLE,
  SHOWCASE_SHEET_OPTION_STYLE,
} from './dev.constants.js'

const { bottomSheets } = showcaseMessages

const BottomSheetShowcase = () => {
  const [open, setOpen] = useState(false)
  const [timeZone, setTimeZone] = useState(null)

  const selectTimeZone = (zone) => {
    setTimeZone(zone)
    setOpen(false)
  }

  return (
    <section style={SHOWCASE_SECTION_STYLE}>
      <h2>{bottomSheets.heading}</h2>
      <p className="text-footnote">{bottomSheets.hint}</p>
      <div style={SHOWCASE_ROW_STYLE}>
        <Button variant="default" onClick={() => setOpen(true)}>
          {bottomSheets.trigger}
        </Button>
        {timeZone && (
          <p>
            {bottomSheets.selected} {timeZone}
          </p>
        )}
      </div>
      <BottomSheet
        open={open}
        onClose={() => setOpen(false)}
        title={bottomSheets.title}
        closeLabel={bottomSheets.close}
      >
        <ul style={SHOWCASE_SHEET_LIST_STYLE}>
          {bottomSheets.timeZones.map((zone) => (
            <li key={zone}>
              <button
                type="button"
                style={SHOWCASE_SHEET_OPTION_STYLE}
                aria-pressed={zone === timeZone}
                onClick={() => selectTimeZone(zone)}
              >
                {zone}
                {zone === timeZone && <CheckIcon size={ICON_SIZES.medium} style={SHOWCASE_SHEET_CHECK_STYLE} />}
              </button>
            </li>
          ))}
        </ul>
      </BottomSheet>
    </section>
  )
}

export default BottomSheetShowcase
