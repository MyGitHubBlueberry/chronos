import { USERNAME_FIELD } from '../settings.constants.js'

const UsernameHint = ({ login }) =>
  login ? <input type="text" name={USERNAME_FIELD} autoComplete="username" value={login} readOnly hidden /> : null

export default UsernameHint
