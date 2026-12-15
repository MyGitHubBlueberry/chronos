import { useEffect, useRef } from 'react'
import { Link as RouterLink, useRevalidator, useRouteError } from 'react-router'
import { useTranslation } from '../../shared/i18n/useTranslation.js'
import Button from '../../shared/ui/Button/Button.jsx'
import { ROUTES } from '../routes.constants.js'
import { REVALIDATOR_IDLE_STATE } from '../../shared/router/router.constants.js'
import { ROUTE_ERROR_KINDS } from './appLayout.constants.js'
import { toRouteErrorKind } from './toRouteErrorKind.js'
import styles from './RouteErrorContent.module.css'

const COPY_KEYS_BY_KIND = Object.freeze({
  [ROUTE_ERROR_KINDS.notFound]: { title: 'routeError.notFoundTitle', text: 'routeError.notFoundText' },
  [ROUTE_ERROR_KINDS.network]: { title: 'routeError.networkTitle', text: 'routeError.networkText' },
  [ROUTE_ERROR_KINDS.chunkLoad]: { title: 'routeError.chunkLoadTitle', text: 'routeError.chunkLoadText' },
  [ROUTE_ERROR_KINDS.unknown]: { title: 'routeError.title', text: 'routeError.text' },
})

const reloadPage = () => window.location.reload()

const RouteErrorContent = ({ kind: kindOverride }) => {
  const { t } = useTranslation('app')
  const error = useRouteError()
  const revalidator = useRevalidator()
  const titleRef = useRef(null)
  const kind = kindOverride ?? toRouteErrorKind(error)
  const isNotFound = kind === ROUTE_ERROR_KINDS.notFound
  const isChunkLoad = kind === ROUTE_ERROR_KINDS.chunkLoad
  const isRetrying = revalidator.state !== REVALIDATOR_IDLE_STATE

  useEffect(() => {
    titleRef.current?.focus()
  }, [])

  const handleRetry = () => {
    if (!isRetrying) revalidator.revalidate()
  }

  return (
    <div className={styles.error}>
      <h1 ref={titleRef} tabIndex={-1} className={styles.title}>
        {t(COPY_KEYS_BY_KIND[kind].title)}
      </h1>
      <p className={styles.text}>{t(COPY_KEYS_BY_KIND[kind].text)}</p>
      <div className={styles.actions}>
        {isChunkLoad && (
          <Button variant="primary" onClick={reloadPage}>
            {t('routeError.reload')}
          </Button>
        )}
        {!isNotFound && !isChunkLoad && (
          <Button
            variant="primary"
            className={styles.retry}
            aria-disabled={isRetrying}
            aria-busy={isRetrying || undefined}
            onClick={handleRetry}
          >
            {t(isRetrying ? 'routeError.retrying' : 'routeError.retry')}
          </Button>
        )}
        <Button as={RouterLink} to={ROUTES.calendars} variant={isNotFound ? 'primary' : 'default'}>
          {t('routeError.back')}
        </Button>
      </div>
    </div>
  )
}

export default RouteErrorContent
