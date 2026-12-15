import clsx from 'clsx'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { dateFormatters } from '../format/dateFormatters.js'
import { toEventDensityLevel } from '../viewModels/toEventDensityLevel.js'
import marker from './dayMarker.module.css'
import styles from './YearDay.module.css'

const YearDay = ({ day, count, isToday, isTabStop, buttonRef, onSelect, onKeyDown, onFocus }) => {
  const { t } = useTranslation('events')
  const date = dateFormatters.dayFullWithYear.format(day)
  const label = count > 0 ? t('yearView.dayLabel', { date, count }) : t('yearView.dayLabelNoEvents', { date })

  return (
    <td className={styles.cell}>
      <button
        ref={buttonRef}
        type="button"
        className={clsx(styles.day, marker.marker)}
        data-today={isToday}
        data-level={toEventDensityLevel(count)}
        aria-current={isToday ? 'date' : undefined}
        aria-label={label}
        tabIndex={isTabStop ? 0 : -1}
        onClick={() => onSelect(day)}
        onKeyDown={(event) => onKeyDown(event, day)}
        onFocus={onFocus}
      >
        {dateFormatters.dayNumber.format(day)}
      </button>
    </td>
  )
}

export default YearDay
