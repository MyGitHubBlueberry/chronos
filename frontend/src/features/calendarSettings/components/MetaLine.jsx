import { Fragment } from 'react'
import { META_SEPARATOR } from '../calendarSettingsView.constants.js'

const MetaLine = ({ parts, className }) => (
  <p className={className}>
    {parts.filter(Boolean).map((part, index) => (
      <Fragment key={part}>
        {index > 0 && <span aria-hidden="true">{META_SEPARATOR}</span>}
        <span>{part}</span>
      </Fragment>
    ))}
  </p>
)

export default MetaLine
