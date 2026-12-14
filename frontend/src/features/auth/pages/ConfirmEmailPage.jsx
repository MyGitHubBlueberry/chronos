import { Link as RouterLink, useLoaderData, useRevalidator } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import { CONFIRM_EMAIL_STATUS } from '../auth.constants.js'
import AuthStatusLayout from '../layouts/AuthStatusLayout.jsx'
import styles from './ConfirmEmailPage.module.css'

const ConfirmEmailPage = () => {
  const { t } = useTranslation('auth')
  const status = useLoaderData()
  const revalidator = useRevalidator()

  const isRevalidating = revalidator.state !== 'idle'

  const copy = (key) => t(`status.confirmEmail.${status}.${key}`)

  return (
    <AuthStatusLayout>
      <div className={styles.text}>
        <h1>{copy('title')}</h1>
        <p>{copy('body')}</p>
        {status === CONFIRM_EMAIL_STATUS.confirmed && <p>{copy('hint')}</p>}
      </div>
      <div className={styles.actions}>
        {status === CONFIRM_EMAIL_STATUS.network ? (
          <Button onClick={() => revalidator.revalidate()} disabled={isRevalidating} aria-busy={isRevalidating || undefined}>
            {isRevalidating ? copy('retrying') : copy('retry')}
          </Button>
        ) : (
          <Button as={RouterLink} to={ROUTES.login}>
            {copy('login')}
          </Button>
        )}
        {status === CONFIRM_EMAIL_STATUS.invalid && (
          <Button as={RouterLink} to={ROUTES.verifyEmail} variant="default">
            {copy('resend')}
          </Button>
        )}
      </div>
    </AuthStatusLayout>
  )
}

export default ConfirmEmailPage
