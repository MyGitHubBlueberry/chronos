import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Chip from '../../../shared/ui/Chip/Chip.jsx'
import styles from './CategoryChips.module.css'

const CategoryChips = ({ categories, selectedId, onSelect }) => {
  const { t } = useTranslation('events')

  if (categories.length === 0) return null

  return (
    <div role="group" aria-label={t('categories.label')} className={styles.chips}>
      <Chip selected={!selectedId} onClick={() => onSelect(null)}>
        {t('categories.all')}
      </Chip>
      {categories.map((category) => {
        const isSelected = category.id === selectedId

        return (
          <Chip
            key={category.id}
            selected={isSelected}
            color={category.color ?? undefined}
            onClick={() => onSelect(isSelected ? null : category.id)}
          >
            <bdi>{category.title}</bdi>
          </Chip>
        )
      })}
    </div>
  )
}

export default CategoryChips
