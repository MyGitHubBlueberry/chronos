import { useTransientStatus } from '../hooks/useTransientStatus.js'
import hidden from './visuallyHidden.module.css'

const EventActionStatus = ({ status }) => {
  const message = useTransientStatus(status)

  return (
    <div role="status" className={hidden.visuallyHidden}>
      {message && <span key={status.id}>{message}</span>}
    </div>
  )
}

export default EventActionStatus
