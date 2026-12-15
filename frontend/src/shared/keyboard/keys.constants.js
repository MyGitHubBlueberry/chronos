export const KEYS = Object.freeze({
  arrowLeft: 'ArrowLeft',
  arrowRight: 'ArrowRight',
  arrowUp: 'ArrowUp',
  arrowDown: 'ArrowDown',
  home: 'Home',
  end: 'End',
  enter: 'Enter',
  escape: 'Escape',
  space: ' ',
  n: 'n',
})

export const KEY_CODES = Object.freeze({
  n: 'KeyN',
})

export const LATIN_LETTER_PATTERN = /^[a-z]$/i

const NON_TEXT_INPUT_TYPES = Object.freeze(['radio', 'checkbox', 'button', 'submit', 'reset', 'range', 'color'])

export const TEXT_ENTRY_SELECTOR = [
  `input${NON_TEXT_INPUT_TYPES.map((type) => `:not([type="${type}" i])`).join('')}`,
  'textarea',
  'select',
  '[contenteditable]:not([contenteditable="false"])',
].join(', ')

export const MODAL_DIALOG_SELECTOR = 'dialog[open], [role="dialog"][aria-modal="true"]'
