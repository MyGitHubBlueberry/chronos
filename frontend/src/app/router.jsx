import { createBrowserRouter, Navigate } from 'react-router'
import PlaceholderPage from './PlaceholderPage.jsx'
import AuthLayout from '../features/auth/layouts/AuthLayout.jsx'
import Button from '../shared/ui/Button/Button.jsx'

const authPages = [
  {
    path: '/login',
    title: 'Log In',
    welcome: 'Welcome back!',
    lead: 'Hurry up and sign back in, you might miss important updates.',
    switchLabel: "I'm new",
  },
  {
    path: '/register',
    title: 'Sign up',
    welcome: 'Welcome!',
    lead: 'Create an account and start planning your days.',
    switchLabel: 'I have an account',
  },
]

const pages = [
  { path: '/verify-email', title: 'Verify your email' },
  { path: '/confirm-email', title: 'Email confirmed' },
  { path: '/forgot-password', title: 'Forgot your password?' },
  { path: '/forgot-password/sent', title: 'Reset email sent' },
  { path: '/reset-password', title: 'Reset password' },
  { path: '/reset-password/success', title: 'Password was reset' },
]

const devRoutes = import.meta.env.DEV
  ? [
      {
        path: '/dev/ui',
        lazy: async () => {
          const { default: Component } = await import('../dev/UiShowcase.jsx')
          return { Component }
        },
      },
    ]
  : []

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/login" replace /> },
  ...authPages.map(({ path, title, welcome, lead, switchLabel }) => ({
    path,
    element: (
      <AuthLayout
        aside={
          <>
            <h2>{welcome}</h2>
            <p><strong>{lead}</strong></p>
            <Button variant="default">{switchLabel}</Button>
          </>
        }
      >
        <h1>{title}</h1>
      </AuthLayout>
    ),
  })),
  ...pages.map(({ path, title }) => ({
    path,
    element: <PlaceholderPage title={title} />,
  })),
  ...devRoutes,
  { path: '*', element: <PlaceholderPage title="Page not found" /> },
])
