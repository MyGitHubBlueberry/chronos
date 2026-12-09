import { messages } from '../../../shared/i18n/messages.js'
import AuthStatusLayout from '../layouts/AuthStatusLayout.jsx'

const { status } = messages.auth

const ForgotPasswordPage = () => (
  <AuthStatusLayout>
    <h1>{status.forgotPassword.title}</h1>
    <p><strong>{status.comingSoon}</strong></p>
  </AuthStatusLayout>
)

export default ForgotPasswordPage
