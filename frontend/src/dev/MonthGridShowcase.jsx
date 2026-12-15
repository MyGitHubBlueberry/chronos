import { useState } from 'react'
import AgendaEventList from '../features/events/components/AgendaEventList.jsx'
import MonthGrid from '../features/events/components/MonthGrid.jsx'
import { addMonths } from '../features/events/dates/addMonths.js'
import { groupEventsByDay } from '../features/events/dates/groupEventsByDay.js'
import { parseDayKey } from '../features/events/dates/parseDayKey.js'
import { toDayKey } from '../features/events/dates/toDayKey.js'
import { dateFormatters } from '../features/events/format/dateFormatters.js'
import { interpolate } from '../shared/i18n/interpolate.js'
import Button from '../shared/ui/Button/Button.jsx'
import showcaseMessages from '../locales/en/uiShowcase.json'
import { SHOWCASE_ROW_STYLE, SHOWCASE_SECTION_STYLE } from './dev.constants.js'
import { SHOWCASE_MONTH_CALENDAR, SHOWCASE_MONTH_GRID } from './monthGridShowcase.constants.js'
import {
  SHOWCASE_CATEGORIES,
  SHOWCASE_DISPLAY_CONTEXT,
  SHOWCASE_EVENTS,
  SHOWCASE_RECURRING_IDS,
  SHOWCASE_TODAY,
} from './monthGridShowcaseData.constants.js'

const { monthGrid } = showcaseMessages

const MonthGridShowcase = () => {
  const [month, setMonth] = useState(() => parseDayKey(SHOWCASE_MONTH_GRID.monthKey))
  const [selectedDay, setSelectedDay] = useState(SHOWCASE_TODAY)
  const [lastAction, setLastAction] = useState(monthGrid.none)
  const dayEvents = groupEventsByDay(SHOWCASE_EVENTS, [selectedDay])[toDayKey(selectedDay)] ?? []
  const formatDay = (day) => dateFormatters.dayFull.format(day)

  const handleSelectDay = (day) => {
    setSelectedDay(day)
    setLastAction(interpolate(monthGrid.actions.select, { date: formatDay(day) }))
  }

  const findEvent = (key) => SHOWCASE_EVENTS.find((event) => event.key === key)

  const handleOpenEvent = (keys, isGroup) =>
    setLastAction(
      isGroup
        ? interpolate(monthGrid.actions.more, { count: keys.length, date: formatDay(findEvent(keys[0]).start) })
        : interpolate(monthGrid.actions.open, { title: findEvent(keys[0]).title }),
    )

  const handleCreateAt = (day) => setLastAction(interpolate(monthGrid.actions.create, { date: formatDay(day) }))

  return (
    <section style={SHOWCASE_SECTION_STYLE} data-showcase="month-grid">
      <h2>{monthGrid.heading}</h2>
      <div style={SHOWCASE_ROW_STYLE}>
        <Button variant="default" onClick={() => setMonth(addMonths(month, -1))}>
          {monthGrid.previous}
        </Button>
        <Button variant="default" onClick={() => setMonth(addMonths(month, 1))}>
          {monthGrid.next}
        </Button>
      </div>
      <p className="text-footnote" data-showcase-output="month-action">
        {monthGrid.lastAction} {lastAction}
      </p>
      <MonthGrid
        month={month}
        today={SHOWCASE_TODAY}
        selectedDay={selectedDay}
        events={SHOWCASE_EVENTS}
        displayContext={SHOWCASE_DISPLAY_CONTEXT}
        onSelectDay={handleSelectDay}
        onOpenEvent={handleOpenEvent}
        onCreateAt={handleCreateAt}
      />
      <h3>{interpolate(monthGrid.agendaHeading, { date: formatDay(selectedDay) })}</h3>
      <AgendaEventList
        events={dayEvents}
        calendar={SHOWCASE_MONTH_CALENDAR}
        categories={SHOWCASE_CATEGORIES}
        sessionUserId={SHOWCASE_MONTH_GRID.sessionUserId}
        recurringIds={SHOWCASE_RECURRING_IDS}
        isToggleLocked={false}
        taskFailure={null}
        onOpenEvent={handleOpenEvent}
        onToggleDone={() => {}}
        onPrepareToggle={() => {}}
      />
    </section>
  )
}

export default MonthGridShowcase
