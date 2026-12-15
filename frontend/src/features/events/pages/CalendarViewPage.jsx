import { useId, useRef, useState } from 'react'
import { useQuery, useSuspenseQuery } from '@tanstack/react-query'
import { useParams } from 'react-router'
import { getSessionUser } from '../../../shared/api/index.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Fab from '../../../shared/ui/Fab/Fab.jsx'
import SegmentedControl from '../../../shared/ui/SegmentedControl/SegmentedControl.jsx'
import { useNow } from '../../notifications/hooks/useNow.js'
import AgendaList from '../components/AgendaList.jsx'
import AgendaStatus from '../components/AgendaStatus.jsx'
import CalendarViewHeader from '../components/CalendarViewHeader.jsx'
import CategoryChips from '../components/CategoryChips.jsx'
import DeleteEventDialog from '../components/DeleteEventDialog.jsx'
import EventActionStatus from '../components/EventActionStatus.jsx'
import EventFormDialog from '../components/EventFormDialog.jsx'
import EventNoticeToast from '../components/EventNoticeToast.jsx'
import EventPeekDialog from '../components/EventPeekDialog.jsx'
import RecurringTaskDoneDialog from '../components/RecurringTaskDoneDialog.jsx'
import WeekNavigator from '../components/WeekNavigator.jsx'
import WeekStrip from '../components/WeekStrip.jsx'
import {
  CALENDAR_VIEW_MODE_LABEL_KEYS,
  CALENDAR_VIEW_MODE_VALUES,
  CALENDAR_VIEW_MODES,
  TODAY_REFRESH_INTERVAL_MS,
} from '../calendarView.constants.js'
import { addDays } from '../dates/addDays.js'
import { DAYS_IN_WEEK } from '../dates/dates.constants.js'
import { getWeekDays } from '../dates/getWeekDays.js'
import { groupEventsByDay } from '../dates/groupEventsByDay.js'
import { isSameDay } from '../dates/isSameDay.js'
import { rangeForWeek } from '../dates/rangeForWeek.js'
import { toDayKey } from '../dates/toDayKey.js'
import { EVENTS_ROUTE_PARAMS } from '../events.constants.js'
import { dateFormatters } from '../format/dateFormatters.js'
import { formatMonthLabel } from '../format/formatMonthLabel.js'
import { useCalendarViewParams } from '../hooks/useCalendarViewParams.js'
import { isElementShown } from '../hooks/isElementShown.js'
import { useEventDialogs } from '../hooks/useEventDialogs.js'
import { useRecurringEventIds } from '../hooks/useRecurringEventIds.js'
import { useTaskDoneToggle } from '../hooks/useTaskDoneToggle.js'
import { canCreateEvents } from '../permissions/canCreateEvents.js'
import { calendarDetailQueryOptions } from '../queries/calendarDetailQueryOptions.js'
import { categoriesQueryOptions } from '../queries/categoriesQueryOptions.js'
import { eventsRangeQueryOptions } from '../queries/eventsRangeQueryOptions.js'
import { resolveActiveCategory } from '../resolveActiveCategory.js'
import { toEventErrorKey } from '../toEventErrorKey.js'
import styles from './CalendarViewPage.module.css'

const CalendarViewPage = () => {
  const { t } = useTranslation('events')
  const calendarId = useParams()[EVENTS_ROUTE_PARAMS.calendarId]
  const monthHeadingId = useId()
  const agendaHeadingId = useId()
  const today = new Date(useNow(TODAY_REFRESH_INTERVAL_MS))
  const { date, category, type, view, selectDay, selectCategory, clearFilters, selectView } = useCalendarViewParams(today)
  const { data: calendar } = useSuspenseQuery(calendarDetailQueryOptions(calendarId))
  const { data: categories } = useSuspenseQuery(categoriesQueryOptions(calendarId))
  const activeCategory = resolveActiveCategory(categories, category)
  const eventsQuery = useQuery(eventsRangeQueryOptions(calendarId, { ...rangeForWeek(date), category: activeCategory, type }))
  const weekEvents = eventsQuery.data ?? []
  const recurringIds = useRecurringEventIds(calendarId, weekEvents)
  const taskToggle = useTaskDoneToggle(calendarId)
  const [hasNavigated, setHasNavigated] = useState(false)
  const [shouldRevealTimeline, setShouldRevealTimeline] = useState(false)
  const newButtonRef = useRef(null)
  const fabRef = useRef(null)

  const days = getWeekDays(date)
  const weekRange = dateFormatters.weekRange.formatRange(days[0], days.at(-1))
  const eventsByDay = groupEventsByDay(weekEvents, days)
  const eventDayKeys = new Set(Object.keys(eventsByDay).filter((dayKey) => eventsByDay[dayKey].length > 0))
  const dayKey = toDayKey(date)
  const dayEvents = eventsByDay[dayKey] ?? []
  const dayLabel = dateFormatters.dayFull.format(date)
  const errorKey = eventsQuery.isError ? toEventErrorKey(eventsQuery.error) : null
  const isLoadingEvents = eventsQuery.isPending || eventsQuery.isPlaceholderData
  const sessionUserId = getSessionUser()?._id
  const canCreate = canCreateEvents(calendar)
  const categoriesById = new Map(categories.map((item) => [item.id, item]))
  const displayContext = { calendar, categories, categoriesById, recurringIds, sessionUserId }

  const afterNavigation = (navigate) => (value) => {
    taskToggle.reset()
    setHasNavigated(true)
    navigate(value)
  }

  const handleSelectDay = afterNavigation(selectDay)
  const handleSelectCategory = afterNavigation(selectCategory)
  const handleClearFilters = afterNavigation(clearFilters)

  const dialogs = useEventDialogs({
    calendarId,
    dayEvents,
    day: date,
    today,
    filter: { categoryId: activeCategory, type },
    categoriesById,
    isSettled: !isLoadingEvents && !eventsQuery.isFetching,
    trigger: weekEvents,
    selectDay,
    clearFilters: handleClearFilters,
    t,
    focusHeading: () => document.getElementById(agendaHeadingId),
    focusEntry: () => [newButtonRef.current, fabRef.current].find(isElementShown) ?? document.getElementById(agendaHeadingId),
  })

  const handleSelectView = (mode) => {
    taskToggle.reset()
    setShouldRevealTimeline(mode === CALENDAR_VIEW_MODES.timeline)
    selectView(mode)
  }

  return (
    <div className={styles.page}>
      <CalendarViewHeader
        calendar={calendar}
        canCreate={canCreate}
        newButtonRef={newButtonRef}
        onCreate={dialogs.openCreate}
      />
      <section aria-labelledby={monthHeadingId} className={styles.week}>
        <WeekNavigator
          headingId={monthHeadingId}
          monthLabel={formatMonthLabel(days)}
          weekRange={weekRange}
          onPrevious={() => handleSelectDay(addDays(date, -DAYS_IN_WEEK))}
          onNext={() => handleSelectDay(addDays(date, DAYS_IN_WEEK))}
          onToday={() => handleSelectDay(today)}
        />
        <WeekStrip
          days={days}
          selectedDay={date}
          today={today}
          eventDayKeys={eventDayKeys}
          label={t('week.label', { range: weekRange })}
          onSelectDay={handleSelectDay}
        />
      </section>
      <CategoryChips categories={categories} selectedId={activeCategory} onSelect={handleSelectCategory} />
      <SegmentedControl
        legend={t('dayView.legend')}
        hideLegend
        options={CALENDAR_VIEW_MODE_VALUES.map((mode) => ({ value: mode, label: t(CALENDAR_VIEW_MODE_LABEL_KEYS[mode]) }))}
        value={view}
        onChange={handleSelectView}
      />
      <AgendaStatus
        isActive={hasNavigated}
        announceKey={`${dayKey}|${activeCategory}|${type}`}
        isLoading={isLoadingEvents}
        errorKey={errorKey}
        count={dayEvents.length}
      />
      <AgendaList
        headingId={agendaHeadingId}
        heading={isSameDay(date, today) ? t('agenda.todayHeading', { date: dayLabel }) : dayLabel}
        view={view}
        day={date}
        now={today}
        dayLabel={dayLabel}
        events={dayEvents}
        isLoading={eventsQuery.isPending}
        isStale={eventsQuery.isPlaceholderData}
        errorKey={errorKey}
        isCategoryFiltered={Boolean(activeCategory)}
        type={type}
        calendar={calendar}
        categories={categories}
        sessionUserId={sessionUserId}
        recurringIds={recurringIds}
        taskFailure={taskToggle.failure}
        shouldReveal={shouldRevealTimeline}
        onRevealed={() => setShouldRevealTimeline(false)}
        onDismissFailure={taskToggle.reset}
        onRetry={() => eventsQuery.refetch()}
        onShowAllCategories={() => handleSelectCategory(null)}
        onClearFilters={() => handleClearFilters()}
        onOpenEvent={dialogs.openPeek}
        onToggleDone={taskToggle.requestToggle}
        onPrepareToggle={taskToggle.prepare}
      />
      {canCreate && (
        <Fab ref={fabRef} label={t('entry.newEvent')} aria-haspopup="dialog" className={styles.fab} onClick={dialogs.openCreate} />
      )}
      <EventActionStatus status={dialogs.status} />
      <EventNoticeToast notice={dialogs.notice} onShowAll={dialogs.showAllFromNotice} onDismiss={dialogs.dismissNotice} />
      <EventPeekDialog
        open={dialogs.peek.isOpen}
        events={dialogs.peek.events}
        isGroup={dialogs.peek.isGroup}
        context={displayContext}
        isToggleLocked={eventsQuery.isPlaceholderData}
        taskFailure={taskToggle.failure}
        opening={dialogs.opening}
        openError={dialogs.openError}
        onClose={dialogs.closePeek}
        onOpenEvent={dialogs.openPeek}
        onEdit={dialogs.requestEdit}
        onDelete={dialogs.requestDelete}
        onToggleDone={taskToggle.requestToggle}
        onPrepareToggle={taskToggle.prepare}
      />
      {dialogs.form.session > 0 && (
        <EventFormDialog
          key={`form-${dialogs.form.session}`}
          open={dialogs.form.open}
          kind={dialogs.form.kind}
          initialValues={dialogs.form.initialValues}
          event={dialogs.form.event}
          isRecurring={dialogs.form.isRecurring}
          recurrence={dialogs.form.recurrence}
          calendarId={calendarId}
          categories={categories}
          onClose={dialogs.closeForm}
          onSaved={dialogs.handleSaved}
        />
      )}
      {dialogs.removal.session > 0 && (
        <DeleteEventDialog
          key={`delete-${dialogs.removal.session}`}
          open={dialogs.removal.open}
          event={dialogs.removal.event}
          isRecurring={dialogs.removal.isRecurring}
          calendarId={calendarId}
          onClose={dialogs.closeRemoval}
          onDeleted={dialogs.handleDeleted}
        />
      )}
      <RecurringTaskDoneDialog
        confirmation={taskToggle.confirmation}
        onConfirm={taskToggle.confirm}
        onCancel={taskToggle.cancel}
      />
    </div>
  )
}

export default CalendarViewPage
