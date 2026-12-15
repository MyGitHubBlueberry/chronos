import { MAIN_CONTENT_ID, ROUTE_ERROR_KINDS } from './appLayout.constants.js'
import RouteErrorContent from './RouteErrorContent.jsx'
import styles from './AppRouteError.module.css'

const AppChunkLoadError = () => (
  <main id={MAIN_CONTENT_ID} className={styles.main}>
    <RouteErrorContent kind={ROUTE_ERROR_KINDS.chunkLoad} />
  </main>
)

export default AppChunkLoadError
