import { useState } from 'react'
import Button from '../../../shared/ui/Button/Button.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import Input from '../../../shared/ui/Input/Input.jsx'
import { ApiError } from '../../../shared/api/index.js'
import { changePassword, verifyPassword } from '../../auth/api.js'
import { PASSWORD_MIN_LENGTH } from '../../auth/auth.constants.js'
import styles from './SettingsOverlays.module.css'

const RESET_PASSWORD_STEPS = Object.freeze({
  currentPassword: 'currentPassword',
  newPassword: 'newPassword',
})

const ResetPasswordFlow = ({ labels, onCancel, onSuccess }) => {
  const [step, setStep] = useState(RESET_PASSWORD_STEPS.currentPassword)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [isBusy, setIsBusy] = useState(false)

  const handleContinue = async () => {
    setIsBusy(true)
    setError('')
    try {
      await verifyPassword(currentPassword)
      setStep(RESET_PASSWORD_STEPS.newPassword)
    } catch (err) {
      if (!(err instanceof ApiError)) throw err
      setError(err.status === 401 ? labels.errors.invalidPassword : labels.errors.unknown)
    } finally {
      setIsBusy(false)
    }
  }

  if (step === RESET_PASSWORD_STEPS.currentPassword) {
    return (
      <div className={styles.fields}>
        <Input
          label={labels.currentPasswordLabel}
          type="password"
          autoComplete="current-password"
          required
          minLength={PASSWORD_MIN_LENGTH}
          value={currentPassword}
          onChange={(event) => setCurrentPassword(event.target.value)}
        />
        <FormError>{error}</FormError>
        <div className={styles.inlineActions}>
          <Button variant="default" className={styles.compactButton} onClick={onCancel} disabled={isBusy}>
            {labels.cancel}
          </Button>
          <Button
            disabled={isBusy || currentPassword.length < PASSWORD_MIN_LENGTH}
            className={styles.compactButton}
            onClick={handleContinue}
          >
            {isBusy ? labels.verifying : labels.continue}
          </Button>
        </div>
      </div>
    )
  }

  const handleSave = async () => {
    if (newPassword !== confirmPassword) {
      setError(labels.errors.mismatch)
      return
    }

    setIsBusy(true)
    setError('')
    try {
      await changePassword(currentPassword, newPassword)
      onSuccess()
    } catch (err) {
      if (!(err instanceof ApiError)) throw err

      if (err.status === 401) {
        setError(labels.errors.invalidPassword)
        setStep(RESET_PASSWORD_STEPS.currentPassword)
      } else {
        setError(labels.errors.unknown)
      }
    } finally {
      setIsBusy(false)
    }
  }

  const isNewPasswordValid = newPassword.length >= PASSWORD_MIN_LENGTH && confirmPassword.length >= PASSWORD_MIN_LENGTH

  return (
    <div className={styles.fields}>
      <Input
        label={labels.newPasswordLabel}
        type="password"
        autoComplete="new-password"
        required
        minLength={PASSWORD_MIN_LENGTH}
        value={newPassword}
        onChange={(event) => setNewPassword(event.target.value)}
      />
      <Input
        label={labels.confirmPasswordLabel}
        type="password"
        autoComplete="new-password"
        required
        minLength={PASSWORD_MIN_LENGTH}
        value={confirmPassword}
        onChange={(event) => setConfirmPassword(event.target.value)}
      />
      <FormError>{error}</FormError>
      <div className={styles.inlineActions}>
        <Button variant="default" className={styles.compactButton} onClick={onCancel} disabled={isBusy}>
          {labels.cancel}
        </Button>
        <Button className={styles.compactButton} onClick={handleSave} disabled={isBusy || !isNewPasswordValid}>
          {isBusy ? labels.saving : labels.save}
        </Button>
      </div>
    </div>
  )
}

export default ResetPasswordFlow
