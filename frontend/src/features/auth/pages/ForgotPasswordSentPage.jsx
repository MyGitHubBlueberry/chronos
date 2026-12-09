import { messages } from '../../../shared/i18n/messages.js'
import AuthStatusLayout from '../layouts/AuthStatusLayout.jsx'

const { status } = messages.auth

const ForgotPasswordSentPage = () => (
  <AuthStatusLayout footer={status.spamTip}>
    <h1>{status.forgotPasswordSent.title}</h1>
    <p><strong>{status.comingSoon}</strong></p>
  </AuthStatusLayout>
)

export default ForgotPasswordSentPage
