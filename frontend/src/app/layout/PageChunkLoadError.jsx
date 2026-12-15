import { ROUTE_ERROR_KINDS } from './appLayout.constants.js'
import RouteErrorContent from './RouteErrorContent.jsx'
import styles from './PageRouteError.module.css'

const PageChunkLoadError = () => (
  <div className={styles.page}>
    <RouteErrorContent kind={ROUTE_ERROR_KINDS.chunkLoad} />
  </div>
)

export default PageChunkLoadError
