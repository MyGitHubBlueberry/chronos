import AuthTabs from '../features/auth/components/AuthTabs.jsx'
import showcaseMessages from '../locales/en/uiShowcase.json'
import { SHOWCASE_AUTH_TABS_CARD_STYLE, SHOWCASE_SECTION_STYLE } from './dev.constants.js'

const { authTabs } = showcaseMessages

const AuthTabsShowcase = () => (
  <section style={SHOWCASE_SECTION_STYLE}>
    <h2>{authTabs.heading}</h2>
    <p className="text-footnote">{authTabs.hint}</p>
    <div style={SHOWCASE_AUTH_TABS_CARD_STYLE}>
      <AuthTabs />
    </div>
  </section>
)

export default AuthTabsShowcase
