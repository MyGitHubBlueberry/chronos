import { Outlet } from 'react-router'
import { useEventArrivalStatus } from '../hooks/useEventArrivalStatus.js'
import EventActionStatus from './EventActionStatus.jsx'

const EventArrivalLayout = () => {
  const status = useEventArrivalStatus()

  return (
    <>
      <Outlet />
      <EventActionStatus status={status} />
    </>
  )
}

export default EventArrivalLayout
