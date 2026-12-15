import { I18N_LOCALE } from '../../../shared/i18n/i18n.constants.js'

const createLanguageNames = () => {
  try {
    return new Intl.DisplayNames([I18N_LOCALE], { type: 'language' })
  } catch {
    return null
  }
}

export const CURRENT_LANGUAGE_NAME = createLanguageNames()?.of(I18N_LOCALE) ?? I18N_LOCALE
