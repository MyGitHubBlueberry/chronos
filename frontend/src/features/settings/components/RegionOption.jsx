import { memo } from 'react'
import { CheckIcon, ICON_SIZES } from '../../../shared/ui/icons/index.js'
import styles from './RegionOptionList.module.css'

const RegionOption = ({ name, value, label, checked, onChange }) => (
  <li role="presentation" className={styles.item}>
    <label className={styles.option}>
      <input type="radio" className={styles.radio} name={name} value={value} checked={checked} onChange={onChange} />
      <span className={styles.label}>{label}</span>
      {checked && <CheckIcon size={ICON_SIZES.medium} className={styles.check} />}
    </label>
  </li>
)

export default memo(RegionOption)
