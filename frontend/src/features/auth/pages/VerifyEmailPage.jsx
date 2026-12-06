import { messages } from '../../../shared/i18n/messages.js'
import AuthStatusLayout from '../layouts/AuthStatusLayout.jsx'

const { status } = messages.auth

function VerifyEmailPage() {
  return (
    <AuthStatusLayout footer={status.spamTip}>
      <h1>{status.verifyEmail.title}</h1>
      <p><strong>{status.comingSoon}</strong></p>
    </AuthStatusLayout>
  )
}

export default VerifyEmailPage
