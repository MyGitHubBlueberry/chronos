import { useId } from 'react'
import { ICON_DEFAULT_SIZE, ICON_STROKE_WIDTH, ICON_VIEW_BOX } from './icons.constants.js'

const IconBase = ({ size = ICON_DEFAULT_SIZE, strokeWidth = ICON_STROKE_WIDTH, title, className, children, ...props }) => {
  const titleId = useId()
  const accessibilityProps = title ? { role: 'img', 'aria-labelledby': titleId } : { 'aria-hidden': 'true' }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox={ICON_VIEW_BOX}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      className={className}
      {...accessibilityProps}
      {...props}
    >
      {title && <title id={titleId}>{title}</title>}
      {children}
    </svg>
  )
}

export default IconBase
