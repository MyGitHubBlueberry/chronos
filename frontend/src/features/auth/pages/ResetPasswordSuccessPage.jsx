import { messages } from '../../../shared/i18n/messages.js'
import AuthStatusLayout from '../layouts/AuthStatusLayout.jsx'

const { status } = messages.auth

function ResetPasswordSuccessPage() {
  return (
    <AuthStatusLayout>
      <h1>{status.resetPasswordSuccess.title}</h1>
      <p><strong>{status.comingSoon}</strong></p>
    </AuthStatusLayout>
  )
}

export default ResetPasswordSuccessPage
