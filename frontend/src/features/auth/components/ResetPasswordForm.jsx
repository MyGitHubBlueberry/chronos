import { useRef } from 'react'
import { Form, Link as RouterLink, useActionData, useNavigation } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { useFocusInvalidField } from '../../../shared/forms/index.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import Input from '../../../shared/ui/Input/Input.jsx'
import { PASSWORD_MIN_LENGTH, RESET_PASSWORD_FIELDS } from '../auth.constants.js'
import authStatusStyles from '../authStatus.module.css'
import styles from './ResetPasswordForm.module.css'

const ResetPasswordForm = ({ token }) => {
  const { t } = useTranslation('auth')
  const actionData = useActionData()
  const navigation = useNavigation()
  const formRef = useRef(null)
  const submitRef = useRef(null)

  const isSubmitting = navigation.state === 'submitting'
  const fieldErrors = actionData?.fieldErrors ?? {}
  const formError = actionData?.formError && t(`errors.${actionData.formError}`, { defaultValue: t('errors.unknown') })

  useFocusInvalidField(formRef, submitRef, Object.values(RESET_PASSWORD_FIELDS), actionData)

  return (
    <Form ref={formRef} method="post" noValidate className={styles.form} aria-busy={isSubmitting || undefined}>
      <input type="hidden" name={RESET_PASSWORD_FIELDS.token} value={token} />

      <div className={styles.fields}>
        <Input
          label={t('status.resetPassword.newPasswordLabel')}
          name={RESET_PASSWORD_FIELDS.newPassword}
          type="password"
          autoComplete="new-password"
          required
          minLength={PASSWORD_MIN_LENGTH}
          error={fieldErrors.new_password && t(`errors.${fieldErrors.new_password}`, { min: PASSWORD_MIN_LENGTH, defaultValue: t('errors.unknown') })}
          showPasswordLabel={t('showPassword')}
          hidePasswordLabel={t('hidePassword')}
        />
        <Input
          label={t('status.resetPassword.confirmPasswordLabel')}
          name={RESET_PASSWORD_FIELDS.confirmPassword}
          type="password"
          autoComplete="new-password"
          required
          minLength={PASSWORD_MIN_LENGTH}
          error={fieldErrors.confirm_password && t(`errors.${fieldErrors.confirm_password}`, { defaultValue: t('errors.unknown') })}
          showPasswordLabel={t('showPassword')}
          hidePasswordLabel={t('hidePassword')}
        />
      </div>

      <FormError className={styles.formError}>{formError}</FormError>

      <div className={authStatusStyles.actions}>
        <Button ref={submitRef} type="submit" disabled={isSubmitting}>
          {isSubmitting ? t('status.resetPassword.submitting') : t('status.resetPassword.submit')}
        </Button>
        <Button as={RouterLink} to={ROUTES.login} variant="default">
          {t('status.resetPassword.back')}
        </Button>
      </div>
    </Form>
  )
}

export default ResetPasswordForm
