import { useRef } from 'react'
import clsx from 'clsx'
import { ChevronDownIcon, ICON_SIZES } from '../icons/index.js'
import { DISCLOSURE_DEFAULT_HEADING_LEVEL, DISCLOSURE_HEADING_LEVELS } from './Disclosure.constants.js'
import styles from './Disclosure.module.css'

const Disclosure = ({
  title,
  headingLevel = DISCLOSURE_DEFAULT_HEADING_LEVEL,
  defaultOpen = false,
  open,
  onToggle,
  name,
  actions,
  children,
  className,
}) => {
  const isControlled = open !== undefined
  const level = DISCLOSURE_HEADING_LEVELS.includes(headingLevel) ? headingLevel : DISCLOSURE_DEFAULT_HEADING_LEVEL
  const Heading = `h${level}`
  const uncontrolledOpenRef = useRef(defaultOpen)

  const handleToggle = (event) => {
    const details = event.currentTarget
    const nextOpen = details.open

    if (!isControlled) {
      if (nextOpen !== uncontrolledOpenRef.current) {
        uncontrolledOpenRef.current = nextOpen
        onToggle?.(nextOpen)
      }

      return
    }

    if (nextOpen === open) {
      return
    }

    onToggle?.(nextOpen)
    details.open = open
  }

  return (
    <div className={clsx(styles.disclosure, actions && styles.hasActions, className)}>
      {actions && <div className={styles.actions}>{actions}</div>}
      <details className={styles.details} name={name} open={isControlled ? open : defaultOpen} onToggle={handleToggle}>
        <summary className={styles.summary}>
          <Heading className={styles.title}>{title}</Heading>
          <ChevronDownIcon className={styles.chevron} size={ICON_SIZES.medium} />
        </summary>
        <div className={styles.content}>{children}</div>
      </details>
    </div>
  )
}

export default Disclosure
