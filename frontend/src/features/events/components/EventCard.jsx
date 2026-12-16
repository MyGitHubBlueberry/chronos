import { useId } from 'react'
import clsx from 'clsx'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Card from '../../../shared/ui/Card/Card.jsx'
import Checkbox from '../../../shared/ui/Checkbox/Checkbox.jsx'
import { BellIcon, ICON_SIZES, PersonIcon, RepeatIcon } from '../../../shared/ui/icons/index.js'
import { TIMELINE_STYLE_PROPERTIES } from '../calendarView.constants.js'
import { EVENT_TYPE_LABEL_KEYS, EVENT_TYPES } from '../events.constants.js'
import { EVENT_ID_ATTRIBUTE, EVENT_KEY_ATTRIBUTE } from '../forms/eventForm.constants.js'
import { formatEventTimeParts } from '../format/formatEventTimeParts.js'
import EventMetaSeparator from './EventMetaSeparator.jsx'
import hidden from './visuallyHidden.module.css'
import tone from './eventTone.module.css'
import styles from './EventCard.module.css'

const EventCard = ({
  event,
  category,
  color,
  isRecurring,
  canEdit,
  isToggleLocked,
  plain = false,
  showToggle = true,
  onOpen,
  onToggleDone,
  onPrepareToggle,
}) => {
  const { t } = useTranslation('events')
  const titleId = useId()
  const hintId = useId()
  const metaId = useId()
  const isTask = event.type === EVENT_TYPES.task
  const hasToggle = isTask && showToggle
  const isReminder = event.type === EVENT_TYPES.reminder
  const timeParts = formatEventTimeParts(event, t, { withDate: plain })
  const lastTimeIndex = timeParts.length - 1
  const prepareToggle = hasToggle && canEdit ? () => onPrepareToggle(event) : undefined
  const typeLabel = t(EVENT_TYPE_LABEL_KEYS[event.type])
  const Container = plain ? 'div' : Card
  const containerProps = plain
    ? { className: styles.plain }
    : {
        as: 'article',
        accent: color,
        style: { [TIMELINE_STYLE_PROPERTIES.eventColor]: color },
        'aria-labelledby': titleId,
        className: clsx(styles.card, tone.tone, onOpen && styles.openable),
      }

  return (
    <Container {...containerProps} onPointerDown={prepareToggle} onFocus={prepareToggle}>
      {hasToggle && !plain && (
        <Checkbox
          aria-labelledby={titleId}
          aria-describedby={canEdit ? undefined : hintId}
          checked={event.isDone}
          disabled={!canEdit || isToggleLocked}
          className={styles.checkbox}
          onChange={(changeEvent) => onToggleDone(event, changeEvent.target.checked)}
        />
      )}
      {isReminder && !plain && <BellIcon size={ICON_SIZES.medium} className={styles.bell} />}
      <div className={styles.body}>
        {!plain && (
          <h3 id={titleId} className={clsx(styles.title, event.isDone && styles.done)}>
            {onOpen ? (
              <button
                type="button"
                className={styles.open}
                aria-haspopup="dialog"
                aria-describedby={metaId}
                {...{ [EVENT_KEY_ATTRIBUTE]: event.key, [EVENT_ID_ATTRIBUTE]: event.id }}
                onClick={() => onOpen(event)}
              >
                <bdi>{event.title}</bdi>
              </button>
            ) : (
              <bdi>{event.title}</bdi>
            )}
          </h3>
        )}
        <p id={metaId} className={styles.meta}>
          {plain ? (
            <span className={styles.metaItem}>
              {isReminder && <BellIcon size={ICON_SIZES.small} />}
              {typeLabel}
            </span>
          ) : (
            <span className={hidden.visuallyHidden}>{t('card.typePrefix', { type: typeLabel })}</span>
          )}
          {isTask && !showToggle && event.isDone && (
            <span className={hidden.visuallyHidden}>{t('card.doneState')}</span>
          )}
          {timeParts.map((part, index) => (
            <span key={index} className={styles.metaItem}>
              {(plain || index > 0) && <EventMetaSeparator />}
              <bdi>{part}</bdi>
              {isRecurring && index === lastTimeIndex && (
                <RepeatIcon size={ICON_SIZES.small} title={t('card.repeats')} className={styles.repeat} />
              )}
            </span>
          ))}
          {category && (
            <span className={styles.metaItem}>
              <EventMetaSeparator />
              {category.color && (
                <span className={styles.categoryDot} style={{ '--category-color': category.color }} aria-hidden="true" />
              )}
              <bdi>{category.title}</bdi>
            </span>
          )}
          {event.attendeeIds.length > 0 && (
            <span className={styles.metaItem}>
              <EventMetaSeparator />
              <PersonIcon size={ICON_SIZES.small} />
              {t('card.inviteesCount', { count: event.attendeeIds.length })}
            </span>
          )}
        </p>
        {event.description && (
          <p className={clsx(styles.description, plain && styles.expanded)}>{event.description}</p>
        )}
        {hasToggle && plain && (
          <Checkbox
            label={t('peek.done')}
            aria-describedby={canEdit ? undefined : hintId}
            checked={event.isDone}
            disabled={!canEdit || isToggleLocked}
            onChange={(changeEvent) => onToggleDone(event, changeEvent.target.checked)}
          />
        )}
        {hasToggle && !canEdit && (
          <span id={hintId} className={hidden.visuallyHidden}>
            {t('card.cannotEdit')}
          </span>
        )}
      </div>
    </Container>
  )
}

export default EventCard
