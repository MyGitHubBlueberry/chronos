import { useId, useRef, useState } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Dialog from '../../../shared/ui/Dialog/Dialog.jsx'
import { DIALOG_SIZES } from '../../../shared/ui/Dialog/Dialog.constants.js'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import Input from '../../../shared/ui/Input/Input.jsx'
import { PASSWORD_MIN_LENGTH } from '../../auth/auth.constants.js'
import { useSettingsForm } from '../hooks/useSettingsForm.js'
import { useChangePassword } from '../mutations/useChangePassword.js'
import { useVerifyPassword } from '../mutations/useVerifyPassword.js'
import { PASSWORD_FIELDS, PASSWORD_FIELD_ORDER, PASSWORD_STEPS } from '../settings.constants.js'
import { currentPasswordSchema, newPasswordSchema } from '../settings.schemas.js'
import UsernameHint from './UsernameHint.jsx'
import styles from './SettingsDialogForm.module.css'

const PasswordDialog = ({ open, login, onClose, onChanged }) => {
  const { t } = useTranslation('settings')
  const formId = useId()
  const currentPasswordRef = useRef(null)
  const verifyPassword = useVerifyPassword()
  const changePassword = useChangePassword()
  const [step, setStep] = useState(PASSWORD_STEPS.verify)
  const [currentPassword, setCurrentPassword] = useState('')
  const isPending = verifyPassword.isPending || changePassword.isPending
  const isVerifyStep = step === PASSWORD_STEPS.verify
  const { formRef, submitRef, result, validate, showError, clearResult } = useSettingsForm({
    fields: PASSWORD_FIELD_ORDER,
    passwordField: PASSWORD_FIELDS.currentPassword,
  })

  const resetState = () => {
    setStep(PASSWORD_STEPS.verify)
    setCurrentPassword('')
    clearResult()
    verifyPassword.reset()
    changePassword.reset()
    formRef.current?.reset()
  }

  const handleClose = () => {
    resetState()
    onClose()
  }

  const handleChanged = () => {
    resetState()
    onChanged()
  }

  const fieldError = (field) => {
    const key = result?.fieldErrors?.[field]

    return key && t(`errors.${key}`, { min: PASSWORD_MIN_LENGTH })
  }

  const handleChangeError = (error) => {
    if (showError(error).fieldErrors?.[PASSWORD_FIELDS.currentPassword]) setStep(PASSWORD_STEPS.verify)
  }

  const submitCurrentPassword = (formValues) => {
    const values = validate(currentPasswordSchema, formValues)

    if (!values) return

    verifyPassword.mutate(values, {
      onSuccess: () => {
        setCurrentPassword(values[PASSWORD_FIELDS.currentPassword])
        setStep(PASSWORD_STEPS.choose)
      },
      onError: showError,
    })
  }

  const submitNewPassword = (formValues) => {
    const values = validate(newPasswordSchema, formValues)

    if (!values) return

    changePassword.mutate(
      {
        [PASSWORD_FIELDS.currentPassword]: currentPassword,
        [PASSWORD_FIELDS.newPassword]: values[PASSWORD_FIELDS.newPassword],
      },
      { onSuccess: handleChanged, onError: handleChangeError },
    )
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (isPending) return

    const formValues = Object.fromEntries(new FormData(event.currentTarget))

    if (isVerifyStep) submitCurrentPassword(formValues)
    else submitNewPassword(formValues)
  }

  const submitLabel = isVerifyStep
    ? t(verifyPassword.isPending ? 'changePassword.verifying' : 'changePassword.continue')
    : t(changePassword.isPending ? 'changePassword.saving' : 'changePassword.save')

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      title={t('changePassword.title')}
      description={
        isVerifyStep
          ? t('changePassword.verifyDescription')
          : t('changePassword.chooseDescription', { min: PASSWORD_MIN_LENGTH })
      }
      closeLabel={t('close')}
      dismissible={!isPending}
      size={DIALOG_SIZES.sm}
      initialFocusRef={currentPasswordRef}
      actions={
        <>
          <Button variant="default" disabled={isPending} onClick={handleClose}>
            {t('cancel')}
          </Button>
          <Button ref={submitRef} type="submit" form={formId} aria-busy={isPending || undefined}>
            {submitLabel}
          </Button>
        </>
      }
    >
      <form id={formId} ref={formRef} noValidate className={styles.form} onSubmit={handleSubmit}>
        <UsernameHint login={login} />
        {isVerifyStep ? (
          <Input
            ref={currentPasswordRef}
            label={t('changePassword.currentPasswordLabel')}
            name={PASSWORD_FIELDS.currentPassword}
            type="password"
            autoComplete="current-password"
            required
            readOnly={isPending}
            error={fieldError(PASSWORD_FIELDS.currentPassword)}
            showPasswordLabel={t('showPassword')}
            hidePasswordLabel={t('hidePassword')}
          />
        ) : (
          <>
            <Input
              label={t('changePassword.newPasswordLabel')}
              name={PASSWORD_FIELDS.newPassword}
              type="password"
              autoComplete="new-password"
              autoFocus
              required
              minLength={PASSWORD_MIN_LENGTH}
              readOnly={isPending}
              error={fieldError(PASSWORD_FIELDS.newPassword)}
              showPasswordLabel={t('showPassword')}
              hidePasswordLabel={t('hidePassword')}
            />
            <Input
              label={t('changePassword.confirmPasswordLabel')}
              name={PASSWORD_FIELDS.confirmPassword}
              type="password"
              autoComplete="new-password"
              required
              readOnly={isPending}
              error={fieldError(PASSWORD_FIELDS.confirmPassword)}
              showPasswordLabel={t('showPassword')}
              hidePasswordLabel={t('hidePassword')}
            />
          </>
        )}
        <FormError>{result?.formError && t(`errors.${result.formError}`)}</FormError>
      </form>
    </Dialog>
  )
}

export default PasswordDialog
