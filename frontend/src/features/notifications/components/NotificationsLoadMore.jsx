import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import styles from './NotificationsLoadMore.module.css'

const NotificationsLoadMore = ({ isLoading, isError, onLoadMore }) => {
  const { t } = useTranslation('notifications')
  const label = isError ? t('retry') : t('loadMore')

  return (
    <div className={styles.loadMore}>
      <p role="status" className={styles.error}>
        {isError ? t('loadMoreError') : ''}
      </p>
      <Button
        variant="default"
        className={styles.button}
        aria-disabled={isLoading || undefined}
        onClick={isLoading ? undefined : onLoadMore}
      >
        {isLoading ? t('loadingMore') : label}
      </Button>
    </div>
  )
}

export default NotificationsLoadMore
