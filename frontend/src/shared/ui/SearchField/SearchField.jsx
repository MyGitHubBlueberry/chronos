import { useId, useRef, useState } from 'react'
import clsx from 'clsx'
import IconButton from '../IconButton/IconButton.jsx'
import { ICON_BUTTON_SIZES } from '../IconButton/IconButton.constants.js'
import { SearchIcon, XMarkIcon } from '../icons/index.js'
import { SEARCH_FIELD_ICON_SIZE, SEARCH_FIELD_INPUT_EVENT } from './SearchField.constants.js'
import styles from './SearchField.module.css'

const setNativeValue = (input, nextValue) => {
  const { set } = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')
  set.call(input, nextValue)
}

const SearchField = ({
  label,
  clearLabel,
  id,
  value,
  defaultValue,
  onChange,
  onClear,
  className,
  ref,
  ...props
}) => {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const inputRef = useRef(null)
  const isControlled = value !== undefined
  const [hasUncontrolledValue, setHasUncontrolledValue] = useState(Boolean(defaultValue))
  const hasValue = isControlled ? String(value ?? '').length > 0 : hasUncontrolledValue
  const canClear = hasValue && !props.disabled && !props.readOnly

  const setInputRef = (node) => {
    inputRef.current = node

    if (typeof ref === 'function') {
      return ref(node)
    }

    if (ref) {
      ref.current = node
    }

    return undefined
  }

  const handleChange = (event) => {
    if (!isControlled) {
      setHasUncontrolledValue(event.target.value.length > 0)
    }

    onChange?.(event)
  }

  const handleClear = () => {
    const input = inputRef.current

    setNativeValue(input, '')
    input.dispatchEvent(new Event(SEARCH_FIELD_INPUT_EVENT, { bubbles: true }))
    onClear?.()
    input.focus()
  }

  return (
    <div className={clsx(styles.field, className)}>
      <label htmlFor={inputId} className={styles.label}>
        {label}
      </label>
      <SearchIcon className={styles.icon} size={SEARCH_FIELD_ICON_SIZE} />
      <input
        {...props}
        ref={setInputRef}
        id={inputId}
        type="search"
        className={styles.input}
        value={value}
        defaultValue={defaultValue}
        onChange={handleChange}
      />
      {canClear && (
        <IconButton
          className={styles.clear}
          size={ICON_BUTTON_SIZES.sm}
          label={clearLabel}
          icon={<XMarkIcon />}
          onClick={handleClear}
        />
      )}
    </div>
  )
}

export default SearchField
