import { ROUTES } from '../../app/routes.constants.js'
import { forgotPasswordAction } from './actions/forgotPasswordAction.js'
import { loginAction } from './actions/loginAction.js'
import { logoutAction } from './actions/logoutAction.js'
import { registerAction } from './actions/registerAction.js'
import { resendEmailVerificationAction } from './actions/resendEmailVerificationAction.js'
import { resetPasswordAction } from './actions/resetPasswordAction.js'
import { rootRedirectLoader } from '../../app/loaders/rootRedirectLoader.js'
import { confirmEmailLoader } from './loaders/confirmEmailLoader.js'
import { guestOnlyLoader } from './loaders/guestOnlyLoader.js'
import { resetPasswordLoader } from './loaders/resetPasswordLoader.js'
import ConfirmEmailPage from './pages/ConfirmEmailPage.jsx'
import ConfirmEmailPending from './pages/ConfirmEmailPending.jsx'
import ForgotPasswordPage from './pages/ForgotPasswordPage.jsx'
import ForgotPasswordSentPage from './pages/ForgotPasswordSentPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import ResetPasswordPage from './pages/ResetPasswordPage.jsx'
import ResetPasswordSuccessPage from './pages/ResetPasswordSuccessPage.jsx'
import VerifyEmailPage from './pages/VerifyEmailPage.jsx'

export const authRoutes = [
  { path: ROUTES.login, Component: LoginPage, loader: guestOnlyLoader, action: loginAction },
  { path: ROUTES.register, Component: RegisterPage, loader: guestOnlyLoader, action: registerAction },
  { path: ROUTES.logout, loader: rootRedirectLoader, action: logoutAction },
  { path: ROUTES.verifyEmail, Component: VerifyEmailPage, action: resendEmailVerificationAction },
  { path: ROUTES.confirmEmail, Component: ConfirmEmailPage, HydrateFallback: ConfirmEmailPending, loader: confirmEmailLoader },
  { path: ROUTES.forgotPassword, Component: ForgotPasswordPage, action: forgotPasswordAction },
  { path: ROUTES.forgotPasswordSent, Component: ForgotPasswordSentPage },
  {
    path: ROUTES.resetPassword,
    Component: ResetPasswordPage,
    loader: resetPasswordLoader,
    shouldRevalidate: () => false,
    action: resetPasswordAction,
  },
  { path: ROUTES.resetPasswordSuccess, Component: ResetPasswordSuccessPage },
]
