import { useState } from 'react'
import clsx from 'clsx'
import { PersonIcon } from '../icons/index.js'
import { AVATAR_SIZES } from './Avatar.constants.js'
import { getInitials } from './getInitials.js'
import styles from './Avatar.module.css'

const Avatar = ({ name, src, size = AVATAR_SIZES.md, decorative = false, className, ...props }) => {
  const [failedSrc, setFailedSrc] = useState(null)
  const initials = getInitials(name)
  const isHidden = decorative || !name?.trim()
  const showImage = Boolean(src) && failedSrc !== src
  const accessibilityProps = isHidden ? { 'aria-hidden': 'true' } : { role: 'img', 'aria-label': name.trim() }

  return (
    <span className={clsx(styles.avatar, styles[size], className)} {...accessibilityProps} {...props}>
      {showImage && <img className={styles.image} src={src} alt="" onError={() => setFailedSrc(src)} />}
      {!showImage && initials && (
        <span className={styles.initials} aria-hidden="true">
          {initials}
        </span>
      )}
      {!showImage && !initials && <PersonIcon className={styles.placeholder} />}
    </span>
  )
}

export default Avatar
