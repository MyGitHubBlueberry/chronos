import { useDebouncedValue } from '../../calendar/hooks/useDebouncedValue.js'
import { REPEAT_SUMMARY_ANNOUNCE_DELAY_MS } from '../forms/repeat.constants.js'
import hidden from './visuallyHidden.module.css'

const EventRepeatAnnouncer = ({ text }) => {
  const announcement = useDebouncedValue(text, REPEAT_SUMMARY_ANNOUNCE_DELAY_MS)

  return (
    <span role="status" className={hidden.visuallyHidden}>
      {announcement}
    </span>
  )
}

export default EventRepeatAnnouncer
