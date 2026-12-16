import clsx from 'clsx'
import { useEffect, useRef } from 'react'
import { useLoaderData } from 'react-router'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import authStatusStyles from '../../auth/authStatus.module.css'
import AuthStatusLayout from '../../auth/layouts/AuthStatusLayout.jsx'
import WelcomeRegionForm from '../components/WelcomeRegionForm.jsx'
import styles from './WelcomePage.module.css'

const WelcomePage = () => {
  const { t } = useTranslation('welcome')
  const { user } = useLoaderData()
  const headingRef = useRef(null)

  useEffect(() => headingRef.current?.focus(), [])

  return (
    <AuthStatusLayout>
      <div className={clsx(authStatusStyles.text, styles.intro)}>
        <h1 ref={headingRef} tabIndex={-1} className={styles.heading}>
          {t('title')}
        </h1>
        <p className={authStatusStyles.body}>{t('body')}</p>
      </div>
      <WelcomeRegionForm user={user} />
    </AuthStatusLayout>
  )
}

export default WelcomePage
