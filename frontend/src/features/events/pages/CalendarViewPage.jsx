import { useEffect, useEffectEvent, useId, useRef, useState } from 'react'
import { useQuery, useSuspenseQuery } from '@tanstack/react-query'
import { Link as RouterLink, useLocation, useParams } from 'react-router'
import { getSessionUser } from '../../../shared/api/index.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Fab from '../../../shared/ui/Fab/Fab.jsx'
import SegmentedControl from '../../../shared/ui/SegmentedControl/SegmentedControl.jsx'
import { useNow } from '../../notifications/hooks/useNow.js'
import AgendaList from '../components/AgendaList.jsx'
import AgendaStatus from '../components/AgendaStatus.jsx'
import CalendarNavigator from '../components/CalendarNavigator.jsx'
import CalendarViewHeader from '../components/CalendarViewHeader.jsx'
import CategoryChips from '../components/CategoryChips.jsx'
import DeleteEventDialog from '../components/DeleteEventDialog.jsx'
import EventActionStatus from '../components/EventActionStatus.jsx'
import EventFormDialog from '../components/EventFormDialog.jsx'
import EventNoticeToast from '../components/EventNoticeToast.jsx'
import EventPeekDialog from '../components/EventPeekDialog.jsx'
import MonthView from '../components/MonthView.jsx'
import WeekStrip from '../components/WeekStrip.jsx'
import WeekView from '../components/WeekView.jsx'
import YearView from '../components/YearView.jsx'
import {
  CALENDAR_MISSING_STATUSES,
  CALENDAR_VIEW_MODE_CONFIG,
  CALENDAR_VIEW_MODE_VALUES,
  CALENDAR_VIEW_MODES,
  CALENDAR_VIEW_UNIT_NAVIGATION_KEYS,
  CREATE_SHORTCUT,
  TODAY_REFRESH_INTERVAL_MS,
} from '../calendarView.constants.js'
import { DATE_UNITS, WEEK_MIDDLE_DAY_INDEX } from '../dates/dates.constants.js'
import { getIsoWeekNumber } from '../dates/getIsoWeekNumber.js'
import { isSameDay } from '../dates/isSameDay.js'
import { isSupportedCalendarDate } from '../dates/isSupportedCalendarDate.js'
import { stepDateByUnit } from '../dates/stepDateByUnit.js'
import { utcToZonedFloating } from '../dates/timeZoneConversion.js'
import { toDayKey } from '../dates/toDayKey.js'
import { getViewerTimeZone } from '../dates/viewerTimeZone.js'
import { EVENTS_ROUTE_PARAMS } from '../events.constants.js'
import { dateFormatters } from '../format/dateFormatters.js'
import { formatPeriodLabel } from '../format/formatPeriodLabel.js'
import { useCalendarViewParams } from '../hooks/useCalendarViewParams.js'
import { isElementShown } from '../hooks/isElementShown.js'
import { resolveViewEntry } from '../hooks/resolveViewEntry.js'
import { useCreateShortcut } from '../hooks/useCreateShortcut.js'
import { useEventDialogs } from '../hooks/useEventDialogs.js'
import { useRecurringEventIds } from '../hooks/useRecurringEventIds.js'
import { useTaskDoneToggle } from '../hooks/useTaskDoneToggle.js'
import { EVENT_ARRIVAL_STATE_KEY } from '../newEvent.constants.js'
import { canCreateEvents } from '../permissions/canCreateEvents.js'
import { calendarDetailQueryOptions } from '../queries/calendarDetailQueryOptions.js'
import { categoriesQueryOptions } from '../queries/categoriesQueryOptions.js'
import { eventsRangeQueryOptions } from '../queries/eventsRangeQueryOptions.js'
import { rangeForCalendarView } from '../rangeForCalendarView.js'
import { resolveActiveCategory } from '../resolveActiveCategory.js'
import { resolveCalendarPeriod } from '../resolveCalendarPeriod.js'
import { toEventErrorKey } from '../toEventErrorKey.js'
import { toNewEventPath } from '../toNewEventPath.js'
import styles from './CalendarViewPage.module.css'

const CalendarViewPage = () => {
  const { t } = useTranslation('events')
  const calendarId = useParams()[EVENTS_ROUTE_PARAMS.calendarId]
  const arrival = useLocation().state?.[EVENT_ARRIVAL_STATE_KEY] ?? null
  const monthHeadingId = useId()
  const agendaHeadingId = useId()
  const today = utcToZonedFloating(new Date(useNow(TODAY_REFRESH_INTERVAL_MS)), getViewerTimeZone())
  const { date, category, type, view, selectDay, selectCategory, clearFilters, selectView, showDate } =
    useCalendarViewParams(today)
  const calendarQuery = useSuspenseQuery(calendarDetailQueryOptions(calendarId))
  const calendar = calendarQuery.data

  if (!calendarQuery.isFetching && CALENDAR_MISSING_STATUSES.includes(calendarQuery.error?.status)) {
    throw calendarQuery.error
  }

  const { data: categories } = useSuspenseQuery(categoriesQueryOptions(calendarId))
  const activeCategory = resolveActiveCategory(categories, category)
  const { unit, layout } = CALENDAR_VIEW_MODE_CONFIG[view]
  const range = rangeForCalendarView(view, date)
  const eventsQuery = useQuery(eventsRangeQueryOptions(calendarId, { ...range, category: activeCategory, type }))
  const rangeEvents = eventsQuery.data ?? []
  const recurringIds = useRecurringEventIds(calendarId, unit === DATE_UNITS.year ? [] : rangeEvents)
  const taskToggle = useTaskDoneToggle(calendarId)
  const [hasNavigated, setHasNavigated] = useState(false)
  const [shouldRevealTimeline, setShouldRevealTimeline] = useState(false)
  const newButtonRef = useRef(null)
  const fabRef = useRef(null)
  const pendingViewFocusRef = useRef(false)
  const [navigatorDay, setNavigatorDay] = useState(date)

  const isDayUnit = unit === DATE_UNITS.day
  const { days, weekEvents, eventDayKeys, dayEvents, visibleCount } = resolveCalendarPeriod(unit, date, rangeEvents)
  const hasWeek = days.length > 0
  const weekRange = hasWeek ? dateFormatters.weekRange.formatRange(days[0], days.at(-1)) : ''
  const weekNumber = hasWeek ? getIsoWeekNumber(days[WEEK_MIDDLE_DAY_INDEX]) : null
  const dayKey = toDayKey(date)
  const dayLabel = dateFormatters.dayFull.format(date)
  const periodLabel = formatPeriodLabel(unit, date, days)
  const navigationKeys = CALENDAR_VIEW_UNIT_NAVIGATION_KEYS[unit]
  const announcementFor = {
    [DATE_UNITS.day]: () => dateFormatters.dayFull.format(navigatorDay),
    [DATE_UNITS.week]: () => t('weekView.label', { number: weekNumber, range: weekRange }),
    [DATE_UNITS.month]: () => periodLabel,
    [DATE_UNITS.year]: () => periodLabel,
  }
  const previousDate = stepDateByUnit(date, unit, -1)
  const nextDate = stepDateByUnit(date, unit, 1)
  const errorKey = eventsQuery.isError ? toEventErrorKey(eventsQuery.error) : null
  const isLoadingEvents = eventsQuery.isPending || eventsQuery.isPlaceholderData
  const sessionUserId = getSessionUser()?._id
  const canCreate = canCreateEvents(calendar)
  const categoriesById = new Map(categories.map((item) => [item.id, item]))
  const displayContext = { calendar, categories, categoriesById, recurringIds, sessionUserId }

  useEffect(() => {
    if (!pendingViewFocusRef.current) return

    pendingViewFocusRef.current = false
    resolveViewEntry(agendaHeadingId)?.focus()
  }, [view, agendaHeadingId])

  const afterNavigation = (navigate) => (value) => {
    taskToggle.reset()
    dialogs.cancelPendingPeek()
    setHasNavigated(true)
    navigate(value)
  }

  const handleSelectDay = afterNavigation(selectDay)
  const handleSelectCategory = afterNavigation(selectCategory)
  const handleClearFilters = afterNavigation(clearFilters)
  const handleSelectMonthDay = afterNavigation((day) => selectDay(day, { replace: true }))
  const handleNavigatorDay = afterNavigation((day) => {
    setNavigatorDay(day)
    selectDay(day)
  })

  const dialogs = useEventDialogs({
    calendarId,
    dayEvents: isDayUnit ? dayEvents : rangeEvents,
    day: date,
    today,
    filter: { categoryId: activeCategory, type },
    categoriesById,
    isSettled: !isLoadingEvents && !eventsQuery.isFetching,
    trigger: rangeEvents,
    selectDay,
    clearFilters: handleClearFilters,
    t,
    focusHeading: () => resolveViewEntry(agendaHeadingId),
    focusEntry: () => [newButtonRef.current, fabRef.current].find(isElementShown) ?? resolveViewEntry(agendaHeadingId),
  })

  const handleCreateAt = canCreate ? (day, time) => dialogs.openCreate(day, time) : undefined
  useCreateShortcut({ enabled: canCreate, onCreate: () => dialogs.openCreate(date) })
  const newEventTo = toNewEventPath(calendarId, { date, view, category: activeCategory, type })

  const focusArrival = useEffectEvent((value) => {
    dialogs.focusArrival(value)
    if (value.reminderFailureCount) dialogs.notifyReminderFailure(value.reminderFailureCount)
  })

  useEffect(() => {
    if (arrival) focusArrival(arrival)
  }, [arrival])

  const handleOpenSearchResult = (event) => {
    taskToggle.reset()
    setHasNavigated(true)
    dialogs.showEvent(event)
  }

  const handleSelectView = (mode) => {
    taskToggle.reset()
    dialogs.cancelPendingPeek()
    setNavigatorDay(date)
    setShouldRevealTimeline(mode === CALENDAR_VIEW_MODES.timeline || mode === CALENDAR_VIEW_MODES.week)
    selectView(mode)
  }

  const handleShowDate = (day, mode) => {
    taskToggle.reset()
    dialogs.cancelPendingPeek()
    setNavigatorDay(day)
    setHasNavigated(true)
    setShouldRevealTimeline(mode === CALENDAR_VIEW_MODES.timeline)
    pendingViewFocusRef.current = true
    showDate(day, mode)
  }

  const timelineProps = {
    calendar,
    categories,
    sessionUserId,
    recurringIds,
    taskFailure: taskToggle.failure,
    shouldReveal: shouldRevealTimeline,
    onRevealed: () => setShouldRevealTimeline(false),
    onDismissFailure: taskToggle.reset,
    onRetry: () => eventsQuery.refetch(),
    onOpenEvent: dialogs.openPeek,
    onToggleDone: taskToggle.requestToggle,
    onPrepareToggle: taskToggle.prepare,
    onCreateAt: handleCreateAt,
  }

  return (
    <div className={styles.page} data-layout={layout}>
      <div className={styles.layout}>
        <CalendarViewHeader
          calendar={calendar}
          canCreate={canCreate}
          view={view}
          newButtonRef={newButtonRef}
          newEventTo={newEventTo}
          displayContext={displayContext}
          onOpenSearchResult={handleOpenSearchResult}
        />
        <section aria-labelledby={monthHeadingId} className={styles.navigation}>
          <CalendarNavigator
            headingId={monthHeadingId}
            heading={periodLabel}
            announcement={announcementFor[unit]()}
            previousLabel={t(navigationKeys.previous)}
            nextLabel={t(navigationKeys.next)}
            canGoPrevious={isSupportedCalendarDate(previousDate)}
            canGoNext={isSupportedCalendarDate(nextDate)}
            onPrevious={() => handleNavigatorDay(previousDate)}
            onNext={() => handleNavigatorDay(nextDate)}
            onToday={() => handleNavigatorDay(today)}
          />
          {isDayUnit && (
            <WeekStrip
              days={days}
              selectedDay={date}
              today={today}
              eventDayKeys={eventDayKeys}
              label={t('week.label', { range: weekRange })}
              onSelectDay={handleSelectDay}
            />
          )}
        </section>
        <SegmentedControl
          legend={t('viewMode.legend')}
          hideLegend
          className={styles.viewSwitcher}
          options={CALENDAR_VIEW_MODE_VALUES.map((mode) => ({ value: mode, label: t(CALENDAR_VIEW_MODE_CONFIG[mode].labelKey) }))}
          value={view}
          onChange={handleSelectView}
        />
        <CategoryChips categories={categories} selectedId={activeCategory} onSelect={handleSelectCategory} />
        <AgendaStatus
          isActive={hasNavigated}
          announceKey={`${isDayUnit ? dayKey : range.from}|${view}|${activeCategory}|${type}`}
          isLoading={isLoadingEvents}
          errorKey={errorKey}
          count={visibleCount}
        />
        {isDayUnit && (
          <AgendaList
            {...timelineProps}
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
            onShowAllCategories={() => handleSelectCategory(null)}
            onClearFilters={() => handleClearFilters()}
          />
        )}
        {unit === DATE_UNITS.week && (
          <WeekView
            {...timelineProps}
            headingId={agendaHeadingId}
            heading={t('calendarGrid.weekNumber', { number: weekNumber })}
            rangeLabel={dateFormatters.dateShort.formatRange(days[0], days.at(-1))}
            label={t('timeline.label', { date: weekRange })}
            days={days}
            events={weekEvents}
            now={today}
            isLoading={eventsQuery.isPending}
            isStale={eventsQuery.isPlaceholderData}
            errorKey={errorKey}
          />
        )}
        {unit === DATE_UNITS.month && (
          <MonthView
            headingId={agendaHeadingId}
            heading={t('calendarGrid.viewHeading', { period: periodLabel })}
            month={date}
            today={today}
            selectedDay={date}
            events={rangeEvents}
            dayEvents={dayEvents}
            displayContext={displayContext}
            isLoading={eventsQuery.isPending}
            isStale={eventsQuery.isPlaceholderData}
            errorKey={errorKey}
            taskFailure={taskToggle.failure}
            onRetry={() => eventsQuery.refetch()}
            onSelectDay={handleSelectMonthDay}
            onOpenEvent={dialogs.openPeek}
            onCreateAt={handleCreateAt}
            onToggleDone={taskToggle.requestToggle}
            onPrepareToggle={taskToggle.prepare}
          />
        )}
        {unit === DATE_UNITS.year && (
          <YearView
            headingId={agendaHeadingId}
            heading={t('calendarGrid.viewHeading', { period: periodLabel })}
            year={date.getFullYear()}
            today={today}
            events={rangeEvents}
            isLoading={eventsQuery.isPending}
            isStale={eventsQuery.isPlaceholderData}
            errorKey={errorKey}
            onRetry={() => eventsQuery.refetch()}
            onSelectMonth={(monthStart) => handleShowDate(monthStart, CALENDAR_VIEW_MODES.month)}
            onSelectDay={(day) => handleShowDate(day, CALENDAR_VIEW_MODES.timeline)}
          />
        )}
        {canCreate && (
          <Fab
            as={RouterLink}
            ref={fabRef}
            to={newEventTo}
            label={t('entry.newEvent')}
            aria-keyshortcuts={CREATE_SHORTCUT.ariaKeys}
            className={styles.fab}
          />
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
            sessionUserId={sessionUserId}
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
      </div>
    </div>
  )
}

export default CalendarViewPage
