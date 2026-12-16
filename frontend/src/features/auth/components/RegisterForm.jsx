import { useRef } from 'react'
import { Form, useActionData, useNavigation } from 'react-router'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { useFocusInvalidField } from '../../../shared/forms/index.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import Input from '../../../shared/ui/Input/Input.jsx'
import { LOGIN_MAX_LENGTH, LOGIN_MIN_LENGTH, PASSWORD_MIN_LENGTH, REGISTER_FIELDS } from '../auth.constants.js'
import { REGISTER_AUTOCOMPLETE } from './RegisterForm.constants.js'
import styles from './RegisterForm.module.css'

const RegisterForm = () => {
  const { t } = useTranslation('auth')
  const actionData = useActionData()
  const navigation = useNavigation()
  const formRef = useRef(null)
  const submitRef = useRef(null)

  const isSubmitting = navigation.state === 'submitting'
  const fieldErrors = actionData?.fieldErrors ?? {}
  const formError = actionData?.formError && t(`errors.${actionData.formError}`, { defaultValue: t('errors.unknown') })

  useFocusInvalidField(formRef, submitRef, Object.values(REGISTER_FIELDS), actionData)

  return (
    <Form ref={formRef} method="post" noValidate className={styles.form} aria-busy={isSubmitting || undefined}>
      <div className={styles.fields}>
        <Input
          label={t('register.loginLabel')}
          name={REGISTER_FIELDS.login}
          type="text"
          autoComplete={REGISTER_AUTOCOMPLETE.login}
          autoCapitalize="none"
          spellCheck={false}
          required
          minLength={LOGIN_MIN_LENGTH}
          maxLength={LOGIN_MAX_LENGTH}
          defaultValue={actionData?.values?.login}
          error={fieldErrors.login && t(`errors.${fieldErrors.login}`, { min: LOGIN_MIN_LENGTH, max: LOGIN_MAX_LENGTH, defaultValue: t('errors.unknown') })}
        />
        <Input
          label={t('register.emailLabel')}
          name={REGISTER_FIELDS.email}
          type="email"
          autoComplete={REGISTER_AUTOCOMPLETE.email}
          autoCapitalize="none"
          spellCheck={false}
          required
          defaultValue={actionData?.values?.email}
          error={fieldErrors.email && t(`errors.${fieldErrors.email}`, { defaultValue: t('errors.unknown') })}
        />
        <Input
          label={t('register.passwordLabel')}
          name={REGISTER_FIELDS.password}
          type="password"
          autoComplete={REGISTER_AUTOCOMPLETE.password}
          required
          minLength={PASSWORD_MIN_LENGTH}
          error={fieldErrors.password && t(`errors.${fieldErrors.password}`, { min: PASSWORD_MIN_LENGTH, defaultValue: t('errors.unknown') })}
          showPasswordLabel={t('showPassword')}
          hidePasswordLabel={t('hidePassword')}
        />
        <Input
          label={t('register.confirmPasswordLabel')}
          name={REGISTER_FIELDS.confirmPassword}
          type="password"
          autoComplete={REGISTER_AUTOCOMPLETE.confirmPassword}
          required
          minLength={PASSWORD_MIN_LENGTH}
          error={fieldErrors.confirm_password && t(`errors.${fieldErrors.confirm_password}`, { defaultValue: t('errors.unknown') })}
          showPasswordLabel={t('showPassword')}
          hidePasswordLabel={t('hidePassword')}
        />
      </div>

      <div className={styles.footer}>
        <FormError>{formError}</FormError>
        <Button ref={submitRef} type="submit" className={styles.submit} disabled={isSubmitting}>
          {isSubmitting ? t('register.submitting') : t('register.submit')}
        </Button>
      </div>
    </Form>
  )
}

export default RegisterForm
