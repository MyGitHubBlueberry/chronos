import hidden from './visuallyHidden.module.css'

const EventActionStatus = ({ status }) => (
  <div role="status" className={hidden.visuallyHidden}>
    {status.message && <span key={status.id}>{status.message}</span>}
  </div>
)

export default EventActionStatus
