import { Link as RouterLink } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import { VerifiedIcon, ICON_SIZES, ICON_STROKE_WIDTHS } from '../../../shared/ui/icons/index.js'
import AuthStatusLayout from '../layouts/AuthStatusLayout.jsx'
import styles from '../authStatus.module.css'

const ResetPasswordSuccessPage = () => {
  const { t } = useTranslation('auth')

  return (
    <AuthStatusLayout icon={<VerifiedIcon size={ICON_SIZES.hero} strokeWidth={ICON_STROKE_WIDTHS.hero} />}>
      <div className={styles.text}>
        <h1>{t('status.resetPasswordSuccess.title')}</h1>
        <p className={styles.body}>{t('status.resetPasswordSuccess.body')}</p>
      </div>
      <Button as={RouterLink} to={ROUTES.login}>
        {t('status.resetPasswordSuccess.login')}
      </Button>
    </AuthStatusLayout>
  )
}

export default ResetPasswordSuccessPage
