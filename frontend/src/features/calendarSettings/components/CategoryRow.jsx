import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import IconButton from '../../../shared/ui/IconButton/IconButton.jsx'
import { PencilIcon, TrashIcon } from '../../../shared/ui/icons/index.js'
import { ROW_ACTION_ATTRIBUTE, SETTINGS_FALLBACK_COLOR } from '../calendarSettingsView.constants.js'
import styles from './CategoryRow.module.css'

const CategoryRow = ({ category, canManage, onEdit, onDelete }) => {
  const { t } = useTranslation('calendarSettings')

  return (
    <li className={styles.row}>
      <span
        className={styles.dot}
        style={{ '--category-color': category.color ?? SETTINGS_FALLBACK_COLOR }}
        aria-hidden="true"
      />
      <span className={styles.title}>{category.title}</span>
      {canManage && (
        <span className={styles.actions}>
          <IconButton
            label={t('categories.edit', { name: isolate(category.title) })}
            icon={<PencilIcon />}
            onClick={() => onEdit(category.id)}
            {...{ [ROW_ACTION_ATTRIBUTE]: category.id }}
          />
          <IconButton
            label={t('categories.delete', { name: isolate(category.title) })}
            icon={<TrashIcon />}
            onClick={() => onDelete(category.id)}
          />
        </span>
      )}
    </li>
  )
}

export default CategoryRow
