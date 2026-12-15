import { useId } from 'react'
import clsx from 'clsx'
import { SEGMENT_COUNT_PROPERTY, SEGMENT_INDEX_PROPERTY } from './SegmentedControl.constants.js'
import styles from './SegmentedControl.module.css'

const SegmentedControl = ({ legend, name, options, value, onChange, hideLegend = false, className, ...props }) => {
  const generatedName = useId()
  const inputName = name ?? generatedName
  const selectedIndex = options.findIndex((option) => option.value === value)
  const trackStyle = {
    [SEGMENT_COUNT_PROPERTY]: options.length,
    [SEGMENT_INDEX_PROPERTY]: Math.max(selectedIndex, 0),
  }

  return (
    <fieldset className={clsx(styles.fieldset, className)} {...props}>
      <legend className={clsx(styles.legend, hideLegend && styles.visuallyHidden)}>{legend}</legend>
      <div className={styles.track} style={trackStyle}>
        {selectedIndex >= 0 && <span className={styles.indicator} aria-hidden="true" />}
        {options.map((option) => (
          <label key={option.value} className={styles.segment}>
            <input
              type="radio"
              className={styles.input}
              name={inputName}
              value={option.value}
              checked={option.value === value}
              onChange={(event) => onChange?.(option.value, event)}
            />
            <span className={styles.label}>
              <span className={styles.labelText}>{option.label}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default SegmentedControl
