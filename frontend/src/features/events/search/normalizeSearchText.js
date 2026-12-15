import { I18N_LOCALE } from '../../../shared/i18n/i18n.constants.js'
import { stripIsolates } from '../../../shared/i18n/isolate.js'
import {
  EVENT_SEARCH_COMBINING_MARKS_PATTERN,
  EVENT_SEARCH_LETTER_FOLD_PATTERN,
  EVENT_SEARCH_LETTER_FOLDS,
  EVENT_SEARCH_NORMALIZATION_FORM,
} from './eventSearch.constants.js'

export const normalizeSearchText = (value) =>
  stripIsolates(value ?? '')
    .toLocaleLowerCase(I18N_LOCALE)
    .normalize(EVENT_SEARCH_NORMALIZATION_FORM)
    .replace(EVENT_SEARCH_COMBINING_MARKS_PATTERN, '')
    .replace(EVENT_SEARCH_LETTER_FOLD_PATTERN, (letter) => EVENT_SEARCH_LETTER_FOLDS[letter])
