import { messages } from './messages.js'

export const resolveMessage = (namespace, key) => {
  const value = key.split('.').reduce((node, segment) => node?.[segment], messages[namespace])

  return typeof value === 'string' ? value : undefined
}
