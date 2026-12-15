import { I18N_LOCALE } from '../../../shared/i18n/i18n.constants.js'
import {
  COMBINING_MARKS_PATTERN,
  SEARCH_NORMALIZATION_FORM,
  SEARCH_RANKS,
  SEARCH_WORD_SEPARATOR_PATTERN,
} from '../region.constants.js'

export const foldSearchText = (text) =>
  text.normalize(SEARCH_NORMALIZATION_FORM).replace(COMBINING_MARKS_PATTERN, '').toLocaleLowerCase(I18N_LOCALE)

export const toSearchKey = ({ label, code }) => {
  const text = foldSearchText(label)

  return {
    text,
    words: text.split(SEARCH_WORD_SEPARATOR_PATTERN).filter(Boolean),
    code: code ? foldSearchText(code) : null,
  }
}

const rankOption = ({ search }, needle) => {
  if (search.code === needle) return SEARCH_RANKS.exact
  if (search.text.startsWith(needle)) return SEARCH_RANKS.prefix
  if (search.words.some((word) => word.startsWith(needle))) return SEARCH_RANKS.wordStart
  if (search.text.includes(needle)) return SEARCH_RANKS.substring

  return null
}

export const searchRegionOptions = (options, query) => {
  const needle = foldSearchText(query.trim())

  if (!needle) return options

  return options
    .map((option, index) => ({ option, index, rank: rankOption(option, needle) }))
    .filter(({ rank }) => rank !== null)
    .sort((first, second) => first.rank - second.rank || first.index - second.index)
    .map(({ option }) => option)
}
