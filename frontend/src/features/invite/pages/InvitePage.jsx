import {
  Form,
  Link as RouterLink,
  useActionData,
  useLoaderData,
  useNavigation,
  useRevalidator,
} from 'react-router'
import { REDIRECT_TO_PARAM, ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { hasSession } from '../../../shared/api/index.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import SurfaceCard from '../../../shared/ui/SurfaceCard/SurfaceCard.jsx'
import { LinkIcon, ICON_SIZES, ICON_STROKE_WIDTHS } from '../../../shared/ui/icons/index.js'
import AuthStatusLayout from '../../auth/layouts/AuthStatusLayout.jsx'
import styles from '../../auth/authStatus.module.css'
import {
  INVITE_INTENT_FIELD,
  INVITE_INTENTS,
  INVITE_STATUSES,
  INVITE_TOKEN_PARAM,
  INVITE_TYPE_FIELD,
  INVITE_TYPES,
} from '../invite.constants.js'

const icon = <LinkIcon size={ICON_SIZES.hero} strokeWidth={ICON_STROKE_WIDTHS.hero} />

const InvitePage = () => {
  const { t } = useTranslation('invite')
  const data = useLoaderData()
  const actionData = useActionData()
  const navigation = useNavigation()
  const revalidator = useRevalidator()

  const isRevalidating = revalidator.state !== 'idle'
  const submittingIntent = navigation.state !== 'idle' ? navigation.formData?.get(INVITE_INTENT_FIELD) : null
  const isJoining = submittingIntent === INVITE_INTENTS.join
  const isRejecting = submittingIntent === INVITE_INTENTS.reject

  const isForbidden = actionData?.formError === INVITE_STATUSES.forbidden
  const formError = !isForbidden && actionData?.formError && t(`errors.${actionData.formError}`, { defaultValue: t('errors.unknown') })

  const status = isForbidden
    ? INVITE_STATUSES.forbidden
    : actionData?.joined
      ? INVITE_STATUSES.joined
      : isJoining && data.status === INVITE_STATUSES.pending ? INVITE_STATUSES.accepting : data.status
  const copy = (key) => t(`status.${status}.${key}`)

  if (status === INVITE_STATUSES.pending) {
    const isJoinLink = data.type === INVITE_TYPES.joinLink
    const loggedIn = hasSession()
    const redirectTarget = `${ROUTES.invite}?${INVITE_TOKEN_PARAM}=${encodeURIComponent(data.token)}`
    const loginLink = `${ROUTES.login}?${REDIRECT_TO_PARAM}=${encodeURIComponent(redirectTarget)}`

    const title = isJoinLink ? (
      <>
        {t('joinLink.title')} <strong>{data.calendar?.title}</strong>?
      </>
    ) : (
      <>
        {t('title')} <strong>{data.event?.title ?? data.calendar?.title}</strong>{' '}
        {data.event ? t('titleEvent') : t('titleCalendar')}
      </>
    )

    const hint = isJoinLink ? (
      <SurfaceCard
        extra={
          <p className={styles.hint}>
            {t('joinLink.validUntil')} {new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(data.expires_at))}
          </p>
        }
      >
        {t('joinLink.hint')}
      </SurfaceCard>
    ) : (
      <SurfaceCard>{t('hint')}</SurfaceCard>
    )

    const rejectButton = isJoinLink ? null : loggedIn ? (
      <Button
        type="submit"
        name={INVITE_INTENT_FIELD}
        value={INVITE_INTENTS.reject}
        variant="default"
        disabled={navigation.state !== 'idle'}
      >
        {isRejecting ? t('rejecting') : t('reject')}
      </Button>
    ) : (
      <Button as={RouterLink} to={loginLink} variant="default">
        {t('loginToReject')}
      </Button>
    )

    return (
      <AuthStatusLayout icon={icon}>
        <div className={styles.text}>
          <h1>{title}</h1>
        </div>
        {loggedIn ? (
          <Form method="post" className={styles.form}>
            <input type="hidden" name={INVITE_TOKEN_PARAM} value={data.token} />
            <input type="hidden" name={INVITE_TYPE_FIELD} value={data.type} />
            {hint}
            <FormError className={styles.formError}>{formError}</FormError>
            <div className={styles.actions}>
              <Button
                type="submit"
                name={INVITE_INTENT_FIELD}
                value={INVITE_INTENTS.join}
                disabled={navigation.state !== 'idle'}
              >
                {isJoining ? t('joining') : t('join')}
              </Button>
              {rejectButton}
            </div>
          </Form>
        ) : (
          <>
            {hint}
            <div className={styles.actions}>
              <Button as={RouterLink} to={loginLink}>
                {t('loginToJoin')}
              </Button>
              {rejectButton}
            </div>
          </>
        )}
      </AuthStatusLayout>
    )
  }

  return (
    <AuthStatusLayout icon={icon}>
      <div className={styles.text}>
        <h1>{copy('title')}</h1>
        <p className={styles.body}>
          {status === INVITE_STATUSES.accepted
            ? t(data.event ? 'status.accepted.eventBody' : 'status.accepted.calendarBody')
            : copy('body')}
        </p>
      </div>
      {status === INVITE_STATUSES.network ? (
        <Button onClick={() => revalidator.revalidate()} disabled={isRevalidating} aria-busy={isRevalidating || undefined}>
          {isRevalidating ? copy('retrying') : copy('retry')}
        </Button>
      ) : (
        <Button as={RouterLink} to={ROUTES.root}>
          {t('home')}
        </Button>
      )}
    </AuthStatusLayout>
  )
}

export default InvitePage
