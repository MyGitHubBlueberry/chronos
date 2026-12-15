import clsx from 'clsx'
import { generatePath, Link } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Card from '../../../shared/ui/Card/Card.jsx'
import IconButton from '../../../shared/ui/IconButton/IconButton.jsx'
import { ICON_BUTTON_SIZES } from '../../../shared/ui/IconButton/IconButton.constants.js'
import { EyeSlashIcon, StarFilledIcon, StarIcon } from '../../../shared/ui/icons/index.js'
import { CALENDAR_ELEMENT_ID_PREFIXES, CALENDAR_FALLBACK_ACCENT } from '../calendar.constants.js'
import { toCalendarElementId } from '../toCalendarElementId.js'
import { getCalendarCardMeta } from './calendarCardMeta.js'
import { CALENDAR_CARD_META_ICON } from './CalendarCard.constants.js'
import styles from './CalendarCard.module.css'

const CalendarCard = ({ calendar, onToggleFavorite, onToggleHidden }) => {
  const { t } = useTranslation('calendar')
  const meta = getCalendarCardMeta(calendar)
  const canToggleHidden = !calendar.isDefault || calendar.isHidden

  return (
    <Card
      as="article"
      interactive={false}
      accent={calendar.displayColor ?? CALENDAR_FALLBACK_ACCENT}
      muted={calendar.isHidden}
      className={styles.card}
    >
      <div className={styles.header}>
        <h3 className={styles.title}>
          <Link
            id={toCalendarElementId(CALENDAR_ELEMENT_ID_PREFIXES.link, calendar.id)}
            to={generatePath(ROUTES.calendar, { calendarId: calendar.id })}
            className={styles.link}
          >
            <bdi>{calendar.title}</bdi>
          </Link>
        </h3>
        <div className={styles.actions}>
          {canToggleHidden && (
            <IconButton
              id={toCalendarElementId(CALENDAR_ELEMENT_ID_PREFIXES.hide, calendar.id)}
              size={ICON_BUTTON_SIZES.sm}
              label={t('card.hide')}
              aria-label={t('card.hideLabel', { title: isolate(calendar.title) })}
              pressed={calendar.isHidden}
              icon={<EyeSlashIcon />}
              className={clsx(styles.action, !calendar.isHidden && styles.revealOnHover)}
              onClick={(event) => onToggleHidden(calendar, event)}
            />
          )}
          <IconButton
            id={toCalendarElementId(CALENDAR_ELEMENT_ID_PREFIXES.favorite, calendar.id)}
            size={ICON_BUTTON_SIZES.sm}
            label={t('card.favorite')}
            aria-label={t('card.favoriteLabel', { title: isolate(calendar.title) })}
            pressed={calendar.isFavorited}
            icon={calendar.isFavorited ? <StarFilledIcon /> : <StarIcon />}
            className={styles.action}
            onClick={(event) => onToggleFavorite(calendar, event)}
          />
        </div>
      </div>
      {calendar.descriptionPreview && <p className={styles.description}>{calendar.descriptionPreview}</p>}
      {meta.length > 0 && (
        <ul role="list" aria-label={t('card.metaLabel', { title: isolate(calendar.title) })} className={styles.meta}>
          {meta.map(({ key, labelKey, count, Icon }) => (
            <li key={key} className={styles.metaItem}>
              {Icon && <Icon className={styles.metaIcon} {...CALENDAR_CARD_META_ICON} />}
              {t(labelKey, { count })}
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

export default CalendarCard
