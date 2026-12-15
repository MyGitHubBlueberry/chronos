import { Link as RouterLink, useLoaderData, useLocation, useRevalidator } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import { VerifiedIcon, ICON_SIZES, ICON_STROKE_WIDTHS } from '../../../shared/ui/icons/index.js'
import { CONFIRM_EMAIL_STATUS } from '../auth.constants.js'
import AuthStatusLayout from '../layouts/AuthStatusLayout.jsx'
import { withRedirectTarget } from '../redirectTarget.js'
import styles from '../authStatus.module.css'

const ConfirmEmailPage = () => {
  const { t } = useTranslation('auth')
  const status = useLoaderData()
  const revalidator = useRevalidator()
  const { search } = useLocation()

  const isRevalidating = revalidator.state !== 'idle'

  const copy = (key) => t(`status.confirmEmail.${status}.${key}`)

  return (
    <AuthStatusLayout
      icon={status === CONFIRM_EMAIL_STATUS.confirmed
        ? <VerifiedIcon size={ICON_SIZES.hero} strokeWidth={ICON_STROKE_WIDTHS.hero} />
        : undefined}
    >
      <div className={styles.text}>
        <h1>{copy('title')}</h1>
        <p className={styles.body}>{copy('body')}</p>
        {status === CONFIRM_EMAIL_STATUS.confirmed && <p className={styles.hint}>{copy('hint')}</p>}
      </div>
      <div className={styles.actions}>
        {status === CONFIRM_EMAIL_STATUS.network ? (
          <Button onClick={() => revalidator.revalidate()} disabled={isRevalidating} aria-busy={isRevalidating || undefined}>
            {isRevalidating ? copy('retrying') : copy('retry')}
          </Button>
        ) : (
          <Button as={RouterLink} to={withRedirectTarget(ROUTES.login, search)}>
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
