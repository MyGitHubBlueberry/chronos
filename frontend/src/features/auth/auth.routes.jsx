import AppChunkLoadError from '../../app/layout/AppChunkLoadError.jsx'
import AuthRouteFallback from '../../app/layout/AuthRouteFallback.jsx'
import { lazyComponent } from '../../app/routing/lazyComponent.js'
import { ROUTES } from '../../app/routes.constants.js'
import { rootRedirectLoader } from '../../app/loaders/rootRedirectLoader.js'
import { forgotPasswordAction } from './actions/forgotPasswordAction.js'
import { loginAction } from './actions/loginAction.js'
import { logoutAction } from './actions/logoutAction.js'
import { registerAction } from './actions/registerAction.js'
import { resendEmailVerificationAction } from './actions/resendEmailVerificationAction.js'
import { resetPasswordAction } from './actions/resetPasswordAction.js'
import { confirmEmailLoader } from './loaders/confirmEmailLoader.js'
import { guestOnlyLoader } from './loaders/guestOnlyLoader.js'
import { resetPasswordLoader } from './loaders/resetPasswordLoader.js'
import ConfirmEmailPending from './pages/ConfirmEmailPending.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'

const lazyAuthPage = (importModule) => lazyComponent(importModule, { Fallback: AppChunkLoadError })

export const authRoutes = [
  { path: ROUTES.login, Component: LoginPage, loader: guestOnlyLoader, action: loginAction },
  {
    path: ROUTES.register,
    Component: RegisterPage,
    loader: guestOnlyLoader,
    action: registerAction,
  },
  { path: ROUTES.logout, element: null, loader: rootRedirectLoader, action: logoutAction },
  {
    path: ROUTES.verifyEmail,
    HydrateFallback: AuthRouteFallback,
    action: resendEmailVerificationAction,
    lazy: { Component: lazyAuthPage(() => import('./pages/VerifyEmailPage.jsx')) },
  },
  {
    path: ROUTES.confirmEmail,
    HydrateFallback: ConfirmEmailPending,
    loader: confirmEmailLoader,
    lazy: { Component: lazyAuthPage(() => import('./pages/ConfirmEmailPage.jsx')) },
  },
  {
    path: ROUTES.forgotPassword,
    HydrateFallback: AuthRouteFallback,
    action: forgotPasswordAction,
    lazy: { Component: lazyAuthPage(() => import('./pages/ForgotPasswordPage.jsx')) },
  },
  {
    path: ROUTES.forgotPasswordSent,
    HydrateFallback: AuthRouteFallback,
    lazy: { Component: lazyAuthPage(() => import('./pages/ForgotPasswordSentPage.jsx')) },
  },
  {
    path: ROUTES.resetPassword,
    HydrateFallback: AuthRouteFallback,
    loader: resetPasswordLoader,
    shouldRevalidate: () => false,
    action: resetPasswordAction,
    lazy: { Component: lazyAuthPage(() => import('./pages/ResetPasswordPage.jsx')) },
  },
  {
    path: ROUTES.resetPasswordSuccess,
    HydrateFallback: AuthRouteFallback,
    lazy: { Component: lazyAuthPage(() => import('./pages/ResetPasswordSuccessPage.jsx')) },
  },
]
