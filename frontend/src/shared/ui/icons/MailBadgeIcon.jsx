import IconBase from './IconBase.jsx'
import IconKnockout from './IconKnockout.jsx'
import { ICON_BADGE_GAP_WIDTH } from './icons.constants.js'

const MailBadgeIcon = (props) => (
  <IconBase {...props}>
    <IconKnockout knockout={<circle cx="19" cy="5.5" r="3" fill="#000" strokeWidth={ICON_BADGE_GAP_WIDTH} />}>
      <rect x="2.5" y="6" width="17" height="13" rx="3" />
      <path d="M3 7.5l8 5.75 8-5.75" />
    </IconKnockout>
    <circle cx="19" cy="5.5" r="3" fill="currentColor" stroke="none" />
  </IconBase>
)

export default MailBadgeIcon
