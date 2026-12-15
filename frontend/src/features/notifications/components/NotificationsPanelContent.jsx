import { useState } from 'react'
import clsx from 'clsx'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import { useLiveRegionReady } from '../hooks/useLiveRegionReady.js'
import { useNotificationsQuery } from '../queries/useNotificationsQuery.js'
import NotificationsList from './NotificationsList.jsx'
import styles from './NotificationsPanelContent.module.css'

const NotificationsPanelContent = ({ onNavigate, focusFallbackRef }) => {
  const { t } = useTranslation('notifications')
  const [showRead, setShowRead] = useState(false)
  const query = useNotificationsQuery({ showRead })
  const isLiveRegionReady = useLiveRegionReady()
  const isLoading = !query.hasData && !query.isLoadError

  return (
    <>
      <p role="status" className={clsx(isLoading && styles.state)}>
        {isLoading && isLiveRegionReady ? t('loading') : ''}
      </p>
      {query.isLoadError && (
        <div role="alert" className={styles.state}>
          <p>{t('loadError')}</p>
          <Button
            variant="default"
            className={styles.retry}
            aria-disabled={query.isFetching || undefined}
            onClick={query.isFetching ? undefined : () => query.refetch()}
          >
            {t('retry')}
          </Button>
        </div>
      )}
      {query.hasData && (
        <NotificationsList
          notifications={query.notifications}
          hasNextPage={query.hasNextPage}
          fetchNextPage={query.fetchNextPage}
          isFetchingNextPage={query.isFetchingNextPage}
          isFetchNextPageError={query.isFetchNextPageError}
          isUpdating={query.isUpdating}
          showRead={showRead}
          onShowReadChange={setShowRead}
          onNavigate={onNavigate}
          focusFallbackRef={focusFallbackRef}
        />
      )}
    </>
  )
}

export default NotificationsPanelContent
