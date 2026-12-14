import IconBase from './IconBase.jsx'
import IconKnockout from './IconKnockout.jsx'
import { ICON_SLASH_GAP_WIDTH, ICON_SLASH_PATH } from './icons.constants.js'

const BellSlashIcon = (props) => (
  <IconBase {...props}>
    <IconKnockout knockout={<path d={ICON_SLASH_PATH} strokeWidth={ICON_SLASH_GAP_WIDTH} />}>
      <path d="M5 17c1-1.2 1.5-2.5 1.5-4.5v-2a5.5 5.5 0 0 1 11 0v2c0 2 .5 3.3 1.5 4.5z" />
      <path d="M10 19.5a2 2 0 0 0 4 0M12 3v2" />
    </IconKnockout>
    <path d={ICON_SLASH_PATH} />
  </IconBase>
)

export default BellSlashIcon
