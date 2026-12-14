import Avatar from '../shared/ui/Avatar/Avatar.jsx'
import { AVATAR_SIZES } from '../shared/ui/Avatar/Avatar.constants.js'
import showcaseMessages from '../locales/en/uiShowcase.json'
import {
  SHOWCASE_AVATAR_BROKEN_IMAGE,
  SHOWCASE_AVATAR_IMAGE,
  SHOWCASE_ROW_STYLE,
  SHOWCASE_SECTION_STYLE,
} from './dev.constants.js'

const { avatars } = showcaseMessages
const { names } = avatars

const AvatarShowcase = () => (
  <section style={SHOWCASE_SECTION_STYLE}>
    <h2>{avatars.heading}</h2>
    <h3>{avatars.sizes}</h3>
    <div style={SHOWCASE_ROW_STYLE}>
      {Object.values(AVATAR_SIZES).map((size) => (
        <Avatar key={size} name={names.full} size={size} />
      ))}
      {Object.values(AVATAR_SIZES).map((size) => (
        <Avatar key={size} name={names.photo} src={SHOWCASE_AVATAR_IMAGE} size={size} />
      ))}
    </div>
    <h3>{avatars.variants}</h3>
    <div style={SHOWCASE_ROW_STYLE}>
      <Avatar name={names.photo} src={SHOWCASE_AVATAR_IMAGE} />
      <Avatar name={names.full} />
      <Avatar name={names.single} />
      <Avatar name="" />
      <Avatar name={names.broken} src={SHOWCASE_AVATAR_BROKEN_IMAGE} />
    </div>
  </section>
)

export default AvatarShowcase
