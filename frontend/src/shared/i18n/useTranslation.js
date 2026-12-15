import { I18N_LOCALE } from './i18n.constants.js'
import { interpolate } from './interpolate.js'
import { resolveMessage } from './resolveMessage.js'

const pluralRules = new Intl.PluralRules(I18N_LOCALE)

const resolvePlural = (namespace, key, count) =>
  typeof count === 'number' ? resolveMessage(namespace, `${key}_${pluralRules.select(count)}`) : undefined

export const useTranslation = (namespace) => {
  const t = (key, options) => {
    const template =
      resolvePlural(namespace, key, options?.count) ?? resolveMessage(namespace, key) ?? options?.defaultValue ?? key

    return interpolate(template, options?.values ? { ...options, ...options.values } : options)
  }

  return { t }
}
