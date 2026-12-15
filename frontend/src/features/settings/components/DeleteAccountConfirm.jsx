import { useState } from 'react'
import clsx from 'clsx'
import Button from '../../../shared/ui/Button/Button.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import Input from '../../../shared/ui/Input/Input.jsx'
import { ApiError } from '../../../shared/api/index.js'
import { deleteAccount } from '../../auth/api.js'
import { PASSWORD_MIN_LENGTH } from '../../auth/auth.constants.js'
import styles from './SettingsOverlays.module.css'

const DeleteAccountConfirm = ({ labels, onCancel, onSuccess }) => {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    setIsDeleting(true)
    setError('')
    try {
      await deleteAccount(password)
      onSuccess()
    } catch (err) {
      if (!(err instanceof ApiError)) throw err
      setError(err.status === 401 ? labels.errors.invalidPassword : labels.errors.unknown)
      setIsDeleting(false)
    }
  }

  return (
    <div className={styles.fields}>
      <Input
        label={labels.passwordLabel}
        type="password"
        autoComplete="current-password"
        required
        minLength={PASSWORD_MIN_LENGTH}
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      <FormError>{error}</FormError>
      <div className={styles.inlineActions}>
        <Button variant="default" className={styles.compactButton} onClick={onCancel} disabled={isDeleting}>
          {labels.cancel}
        </Button>
        <Button
          className={clsx(styles.compactButton, styles.dangerButton)}
          onClick={handleDelete}
          disabled={isDeleting || password.length < PASSWORD_MIN_LENGTH}
        >
          {isDeleting ? labels.deleting : labels.confirm}
        </Button>
      </div>
    </div>
  )
}

export default DeleteAccountConfirm
