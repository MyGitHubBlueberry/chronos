import { useId } from 'react'
import clsx from 'clsx'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Card from '../../../shared/ui/Card/Card.jsx'
import Checkbox from '../../../shared/ui/Checkbox/Checkbox.jsx'
import { BellIcon, ICON_SIZES, RepeatIcon } from '../../../shared/ui/icons/index.js'
import { EVENT_TYPE_LABEL_KEYS, EVENT_TYPES } from '../events.constants.js'
import { formatEventTimeParts } from '../format/formatEventTimeParts.js'
import EventMetaSeparator from './EventMetaSeparator.jsx'
import hidden from './visuallyHidden.module.css'
import styles from './EventCard.module.css'

const EventCard = ({ event, category, color, isRecurring, canEdit, isToggleLocked, onToggleDone, onPrepareToggle }) => {
  const { t } = useTranslation('events')
  const titleId = useId()
  const hintId = useId()
  const isTask = event.type === EVENT_TYPES.task
  const isReminder = event.type === EVENT_TYPES.reminder
  const timeParts = formatEventTimeParts(event, t)
  const lastTimeIndex = timeParts.length - 1
  const prepareToggle = isTask && canEdit ? () => onPrepareToggle(event) : undefined

  return (
    <Card
      as="article"
      accent={color}
      aria-labelledby={titleId}
      className={styles.card}
      onPointerDown={prepareToggle}
      onFocus={prepareToggle}
    >
      {isTask && (
        <Checkbox
          aria-labelledby={titleId}
          aria-describedby={canEdit ? undefined : hintId}
          checked={event.isDone}
          disabled={!canEdit || isToggleLocked}
          className={styles.checkbox}
          onChange={(changeEvent) => onToggleDone(event, changeEvent.target.checked)}
        />
      )}
      {isReminder && <BellIcon size={ICON_SIZES.medium} className={styles.bell} />}
      <div className={styles.body}>
        <h3 id={titleId} className={clsx(styles.title, event.isDone && styles.done)}>
          {event.title}
        </h3>
        <p className={styles.meta}>
          <span className={hidden.visuallyHidden}>{t('card.typePrefix', { type: t(EVENT_TYPE_LABEL_KEYS[event.type]) })}</span>
          {timeParts.map((part, index) => (
            <span key={index} className={styles.metaItem}>
              {index > 0 && <EventMetaSeparator />}
              {part}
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
              {category.title}
            </span>
          )}
        </p>
        {event.description && <p className={styles.description}>{event.description}</p>}
        {isTask && !canEdit && (
          <span id={hintId} className={hidden.visuallyHidden}>
            {t('card.cannotEdit')}
          </span>
        )}
      </div>
    </Card>
  )
}

export default EventCard
