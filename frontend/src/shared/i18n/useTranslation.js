import { resolveMessage } from './resolveMessage.js'

export const useTranslation = (namespace) => {
  const t = (key, options) => resolveMessage(namespace, key) ?? options?.defaultValue ?? key

  return { t }
}
