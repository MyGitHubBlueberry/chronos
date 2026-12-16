import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import Card from '../../../shared/ui/Card/Card.jsx'
import { utcToZonedFloating } from '../dates/timeZoneConversion.js'
import { getViewerTimeZone } from '../dates/viewerTimeZone.js'
import { createEventFormValues } from '../forms/createEventFormValues.js'
import { EVENT_DIALOG_KINDS } from '../forms/eventForm.constants.js'
import { useEventForm } from '../hooks/useEventForm.js'
import { useCanNavigateRef } from '../hooks/useCanNavigateRef.js'
import { parseNewEventParams } from '../loaders/parseNewEventParams.js'
import { resolveActiveCategory } from '../resolveActiveCategory.js'
import { toCalendarViewPath } from '../toCalendarViewPath.js'
import { toCreatedEventLocation } from '../toCreatedEventLocation.js'
import EventForm from './EventForm.jsx'
import NewEventActions from './NewEventActions.jsx'
import NewEventHeader from './NewEventHeader.jsx'
import styles from './NewEventView.module.css'

const NewEventView = ({ calendar, categories, searchParams }) => {
  const navigate = useNavigate()
  const canNavigateRef = useCanNavigateRef()
  const headingRef = useRef(null)
  const [hasSaved, setHasSaved] = useState(false)
  const [params] = useState(() => parseNewEventParams(searchParams))
  const { date: day, time, type, view } = params
  const category = resolveActiveCategory(categories, params.category)
  const [initialValues] = useState(() =>
    createEventFormValues({ day, now: utcToZonedFloating(new Date(), getViewerTimeZone()), time, type, categoryId: category }),
  )
  const backTo = toCalendarViewPath(calendar.id, { date: day, view, category, type })

  useEffect(() => headingRef.current?.focus(), [])

  const handleSaved = (saved) => {
    if (!canNavigateRef.current) return

    const { to, state } = toCreatedEventLocation(calendar.id, { view, category, type }, saved)

    setHasSaved(true)
    navigate(to, { replace: true, state })
  }

  const { form, formRef, titleRef, formErrorRef } = useEventForm({
    kind: EVENT_DIALOG_KINDS.create,
    initialValues,
    event: null,
    isRecurring: false,
    recurrence: null,
    calendarId: calendar.id,
    categories,
    isLocked: hasSaved,
    onClose: () => navigate(backTo, { replace: true }),
    onSaved: handleSaved,
  })

  return (
    <div className={styles.page}>
      <NewEventHeader calendar={calendar} backTo={backTo} heading={form.heading} headingRef={headingRef} />
      <Card className={styles.card}>
        <div className={styles.body}>
          <EventForm
            form={form}
            formRef={formRef}
            titleRef={titleRef}
            formErrorRef={formErrorRef}
            categories={categories}
          />
          <NewEventActions form={form} cancelTo={backTo} />
        </div>
      </Card>
    </div>
  )
}

export default NewEventView
