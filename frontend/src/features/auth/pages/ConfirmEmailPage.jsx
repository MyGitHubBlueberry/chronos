import { messages } from '../../../shared/i18n/messages.js'
import AuthStatusLayout from '../layouts/AuthStatusLayout.jsx'

const { status } = messages.auth

function ConfirmEmailPage() {
  return (
    <AuthStatusLayout>
      <h1>{status.confirmEmail.title}</h1>
      <p><strong>{status.comingSoon}</strong></p>
    </AuthStatusLayout>
  )
}

export default ConfirmEmailPage
