import { I18N_PLACEHOLDER_PATTERN } from './i18n.constants.js'

export const interpolate = (template, values) =>
  values
    ? template.replace(I18N_PLACEHOLDER_PATTERN, (match, name) => (Object.hasOwn(values, name) ? String(values[name] ?? match) : match))
    : template
