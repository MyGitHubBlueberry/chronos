import { useState } from 'react'
import YearGrid from '../features/events/components/YearGrid.jsx'
import { parseDayKey } from '../features/events/dates/parseDayKey.js'
import { toDayKey } from '../features/events/dates/toDayKey.js'
import Switch from '../shared/ui/Switch/Switch.jsx'
import showcaseMessages from '../locales/en/uiShowcase.json'
import { SHOWCASE_LIST_STYLE, SHOWCASE_SECTION_STYLE } from './dev.constants.js'
import { SHOWCASE_YEAR_GRID } from './yearGridShowcase.constants.js'
import { SHOWCASE_EVENTS } from './yearGridShowcaseData.constants.js'

const { yearGrid } = showcaseMessages

const YearGridShowcase = () => {
  const [showWeekNumbers, setShowWeekNumbers] = useState(true)
  const [lastMonth, setLastMonth] = useState(null)
  const [lastDay, setLastDay] = useState(null)

  return (
    <section style={SHOWCASE_SECTION_STYLE} data-showcase="year-grid">
      <h2>{yearGrid.heading}</h2>
      <div style={SHOWCASE_LIST_STYLE}>
        <Switch
          label={yearGrid.weekNumbers}
          checked={showWeekNumbers}
          onChange={(event) => setShowWeekNumbers(event.target.checked)}
        />
      </div>
      <p className="text-footnote" data-showcase-output="month">
        {yearGrid.lastMonth} {lastMonth ? toDayKey(lastMonth) : yearGrid.none}
      </p>
      <p className="text-footnote" data-showcase-output="day">
        {yearGrid.lastDay} {lastDay ? toDayKey(lastDay) : yearGrid.none}
      </p>
      <YearGrid
        year={SHOWCASE_YEAR_GRID.year}
        today={parseDayKey(SHOWCASE_YEAR_GRID.todayKey)}
        events={SHOWCASE_EVENTS}
        showWeekNumbers={showWeekNumbers}
        onSelectMonth={setLastMonth}
        onSelectDay={setLastDay}
      />
    </section>
  )
}

export default YearGridShowcase
