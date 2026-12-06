import { messages } from '../../../shared/i18n/messages.js'
import AuthStatusLayout from '../layouts/AuthStatusLayout.jsx'

const { status } = messages.auth

function ResetPasswordPage() {
  return (
    <AuthStatusLayout>
      <h1>{status.resetPassword.title}</h1>
      <p><strong>{status.comingSoon}</strong></p>
    </AuthStatusLayout>
  )
}

export default ResetPasswordPage
