export const memoizeByLocale = (create) => {
  const cache = new Map()

  return (locale) => {
    if (!cache.has(locale)) cache.set(locale, create(locale))

    return cache.get(locale)
  }
}
