import { useId } from 'react'
import clsx from 'clsx'
import statusStyles from '../../auth/authStatus.module.css'
import InviteHeading from './InviteHeading.jsx'
import styles from './InviteMessage.module.css'

const InviteMessage = ({ title, body, meta, role, focusOnMount = true, isQuietBody = false }) => {
  const bodyId = useId()

  return (
    <div className={clsx(statusStyles.text, styles.text)} role={role}>
      <InviteHeading describedBy={focusOnMount ? bodyId : undefined} focusOnMount={focusOnMount}>
        {title}
      </InviteHeading>
      <p id={bodyId} className={isQuietBody ? styles.quietBody : statusStyles.body}>
        {body}
      </p>
      {meta ? <p className={styles.meta}>{meta}</p> : null}
    </div>
  )
}

export default InviteMessage
