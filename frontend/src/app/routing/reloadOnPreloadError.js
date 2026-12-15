import { NAVIGATION_IDLE_STATE, PRELOAD_ERROR_EVENT, PRELOAD_RELOAD_GUARD_MS, PRELOAD_RELOAD_STORAGE_KEY } from './routing.constants.js'

const readLastReloadAt = () => Number(sessionStorage.getItem(PRELOAD_RELOAD_STORAGE_KEY) ?? 0)

const reloadAt = (router) => {
  const target = router.state.navigation.location

  if (target) window.location.assign(router.createHref(target))
  else window.location.reload()
}

export const reloadOnPreloadError = (router) => {
  window.addEventListener(PRELOAD_ERROR_EVENT, () => {
    const isRouting = !router.state.initialized || router.state.navigation.state !== NAVIGATION_IDLE_STATE
    const now = Date.now()

    if (!navigator.onLine || !isRouting || now - readLastReloadAt() < PRELOAD_RELOAD_GUARD_MS) return

    sessionStorage.setItem(PRELOAD_RELOAD_STORAGE_KEY, String(now))
    reloadAt(router)
  })
}
