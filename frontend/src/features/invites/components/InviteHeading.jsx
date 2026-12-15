import { useEffect, useRef } from 'react'
import styles from './InviteHeading.module.css'

const InviteHeading = ({ children, describedBy, focusOnMount = true }) => {
  const headingRef = useRef(null)

  useEffect(() => {
    if (focusOnMount) headingRef.current?.focus()
  }, [focusOnMount])

  return (
    <h1
      ref={headingRef}
      tabIndex={focusOnMount ? -1 : undefined}
      aria-describedby={describedBy}
      className={styles.heading}
    >
      {children}
    </h1>
  )
}

export default InviteHeading
