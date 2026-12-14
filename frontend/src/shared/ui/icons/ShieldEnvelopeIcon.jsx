import IconBase from './IconBase.jsx'
import IconKnockout from './IconKnockout.jsx'
import { ICON_BADGE_GAP_WIDTH, ICON_SHIELD_BADGE_PATH } from './icons.constants.js'

const ShieldEnvelopeIcon = (props) => (
  <IconBase {...props}>
    <IconKnockout knockout={<path d={ICON_SHIELD_BADGE_PATH} fill="#000" strokeWidth={ICON_BADGE_GAP_WIDTH} />}>
      <rect x="2.5" y="4" width="16" height="12.5" rx="3" />
      <path d="M3 5.5l7.5 5.5 7.5-5.5" />
    </IconKnockout>
    <path d={ICON_SHIELD_BADGE_PATH} />
  </IconBase>
)

export default ShieldEnvelopeIcon
