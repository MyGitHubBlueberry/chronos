import { Link as RouterLink, useLoaderData } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import { LockResetIcon, ICON_SIZES, ICON_STROKE_WIDTHS } from '../../../shared/ui/icons/index.js'
import ResetPasswordForm from '../components/ResetPasswordForm.jsx'
import AuthStatusLayout from '../layouts/AuthStatusLayout.jsx'
import styles from '../authStatus.module.css'

const ResetPasswordPage = () => {
  const { t } = useTranslation('auth')
  const { token } = useLoaderData()

  return (
    <AuthStatusLayout icon={<LockResetIcon size={ICON_SIZES.hero} strokeWidth={ICON_STROKE_WIDTHS.hero} />}>
      {token ? (
        <>
          <div className={styles.text}>
            <h1>{t('status.resetPassword.title')}</h1>
            <p className={styles.body}>{t('status.resetPassword.body')}</p>
          </div>
          <ResetPasswordForm token={token} />
        </>
      ) : (
        <>
          <div className={styles.text}>
            <h1>{t('status.resetPassword.invalid.title')}</h1>
            <p className={styles.body}>{t('status.resetPassword.invalid.body')}</p>
          </div>
          <Button as={RouterLink} to={ROUTES.forgotPassword} variant="default">
            {t('status.resetPassword.invalid.requestNew')}
          </Button>
        </>
      )}
    </AuthStatusLayout>
  )
}

export default ResetPasswordPage
