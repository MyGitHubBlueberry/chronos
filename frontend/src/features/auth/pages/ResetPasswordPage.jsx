import { useState } from 'react'
import { Link as RouterLink } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import { LockResetIcon, ICON_SIZES, ICON_STROKE_WIDTHS } from '../../../shared/ui/icons/index.js'
import { RESET_PASSWORD_TOKEN_PARAM } from '../auth.constants.js'
import ResetPasswordForm from '../components/ResetPasswordForm.jsx'
import AuthStatusLayout from '../layouts/AuthStatusLayout.jsx'
import styles from '../authStatus.module.css'

const readToken = () => new URLSearchParams(window.location.hash.slice(1)).get(RESET_PASSWORD_TOKEN_PARAM)

const ResetPasswordPage = () => {
  const { t } = useTranslation('auth')
  const [token] = useState(readToken)

  return (
    <AuthStatusLayout icon={<LockResetIcon size={ICON_SIZES.hero} strokeWidth={ICON_STROKE_WIDTHS.hero} />}>
      {token ? (
        <>
          <div className={styles.text}>
            <h1>{t('status.resetPassword.title')}</h1>
            <h3>{t('status.resetPassword.body')}</h3>
          </div>
          <ResetPasswordForm token={token} />
        </>
      ) : (
        <>
          <div className={styles.text}>
            <h1>{t('status.resetPassword.invalid.title')}</h1>
            <h3>{t('status.resetPassword.invalid.body')}</h3>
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
