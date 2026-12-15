import { useRef } from 'react'
import { useNavigation, useSearchParams } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import NotificationsList from '../components/NotificationsList.jsx'
import { SEEN_SEARCH_PARAM, SEEN_SEARCH_PARAM_ON } from '../notifications.constants.js'
import { parseShowRead } from '../parseShowRead.js'
import { useNotifications } from '../queries/useNotifications.js'
import styles from './NotificationsPage.module.css'

const NotificationsPage = () => {
  const { t } = useTranslation('notifications')
  const [searchParams, setSearchParams] = useSearchParams()
  const navigation = useNavigation()
  const headingRef = useRef(null)
  const showRead = parseShowRead(searchParams)
  const isNavigatingHere = navigation.location?.pathname === ROUTES.notifications
  const displayedShowRead = isNavigatingHere ? parseShowRead(new URLSearchParams(navigation.location.search)) : showRead
  const { notifications, hasNextPage, fetchNextPage, isFetchingNextPage, isFetchNextPageError } = useNotifications({ showRead })

  const handleShowReadChange = (checked) =>
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current)

        if (checked) next.set(SEEN_SEARCH_PARAM, SEEN_SEARCH_PARAM_ON)
        else next.delete(SEEN_SEARCH_PARAM)

        return next
      },
      { replace: true },
    )

  return (
    <div className={styles.page}>
      <h1 ref={headingRef} tabIndex={-1} className={styles.heading}>
        {t('title')}
      </h1>
      <NotificationsList
        notifications={notifications}
        hasNextPage={hasNextPage}
        fetchNextPage={fetchNextPage}
        isFetchingNextPage={isFetchingNextPage}
        isFetchNextPageError={isFetchNextPageError}
        isUpdating={displayedShowRead !== showRead}
        showRead={displayedShowRead}
        onShowReadChange={handleShowReadChange}
        focusFallbackRef={headingRef}
      />
    </div>
  )
}

export default NotificationsPage
