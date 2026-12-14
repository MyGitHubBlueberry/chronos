import IconBase from './IconBase.jsx'
import IconKnockout from './IconKnockout.jsx'
import { ICON_SLASH_GAP_WIDTH, ICON_SLASH_PATH } from './icons.constants.js'

const EyeSlashIcon = (props) => (
  <IconBase {...props}>
    <IconKnockout knockout={<path d={ICON_SLASH_PATH} strokeWidth={ICON_SLASH_GAP_WIDTH} />}>
      <path d="M2.5 12C4.5 7.9 8 5.75 12 5.75s7.5 2.15 9.5 6.25c-2 4.1-5.5 6.25-9.5 6.25S4.5 16.1 2.5 12z" />
      <circle cx="12" cy="12" r="3" />
    </IconKnockout>
    <path d={ICON_SLASH_PATH} />
  </IconBase>
)

export default EyeSlashIcon
