import { MAIN_CONTENT_ID } from './appLayout.constants.js'
import RouteErrorContent from './RouteErrorContent.jsx'
import styles from './AppRouteError.module.css'

const AppRouteError = () => (
  <main id={MAIN_CONTENT_ID} className={styles.main}>
    <RouteErrorContent />
  </main>
)

export default AppRouteError
