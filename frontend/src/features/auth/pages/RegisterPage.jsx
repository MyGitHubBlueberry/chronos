import { Link as RouterLink } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { messages } from '../../../shared/i18n/messages.js'
import Link from '../../../shared/ui/Link/Link.jsx'
import AuthLayout from '../layouts/AuthLayout.jsx'

const copy = messages.auth.register

function RegisterPage() {
  return (
    <AuthLayout
      aside={
        <>
          <h2>{copy.welcome}</h2>
          <p><strong>{copy.lead}</strong></p>
          <Link as={RouterLink} to={ROUTES.login}>{copy.switchLabel}</Link>
        </>
      }
    >
      <h1>{copy.title}</h1>
    </AuthLayout>
  )
}

export default RegisterPage
