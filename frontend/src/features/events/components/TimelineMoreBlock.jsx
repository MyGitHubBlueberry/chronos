import { isolate, isolateLtr } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { formatGroupTimeRange } from '../format/formatGroupTimeRange.js'
import { timelineBlockStyle } from './timelineBlockStyle.js'
import styles from './TimelineMoreBlock.module.css'

const TimelineMoreBlock = ({ segment, onOpen }) => {
  const { t } = useTranslation('events')
  const count = segment.events.length

  return (
    <li className={styles.block} style={timelineBlockStyle(segment)}>
      <button
        type="button"
        className={styles.open}
        aria-label={t('timeline.moreLabel', { count, time: isolate(formatGroupTimeRange(segment.events)) })}
        aria-haspopup="dialog"
        onClick={onOpen}
      >
        <span className={styles.label}>
          {t('timeline.more', { count, badge: isolateLtr(t('timeline.moreBadge', { count })) })}
        </span>
        <bdi dir="ltr" className={styles.badge}>
          {t('timeline.moreBadge', { count })}
        </bdi>
      </button>
    </li>
  )
}

export default TimelineMoreBlock
