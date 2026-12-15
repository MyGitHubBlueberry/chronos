import Input from '../../../shared/ui/Input/Input.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import { LOGIN_MAX_LENGTH, LOGIN_MIN_LENGTH } from '../../auth/auth.constants.js'
import styles from './SettingsOverlays.module.css'

const EditProfileFields = ({ displayName, login, onChangeDisplayName, onChangeLogin, labels, error }) => (
  <div className={styles.fields}>
    <Input
      label={labels.displayNameLabel}
      value={displayName}
      onChange={(event) => onChangeDisplayName(event.target.value)}
      required
    />
    <Input
      label={labels.loginLabel}
      value={login}
      onChange={(event) => onChangeLogin(event.target.value)}
      autoCapitalize="none"
      spellCheck={false}
      required
      minLength={LOGIN_MIN_LENGTH}
      maxLength={LOGIN_MAX_LENGTH}
    />
    <FormError>{error}</FormError>
  </div>
)

export default EditProfileFields
