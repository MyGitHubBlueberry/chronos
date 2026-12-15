import { useState } from 'react'
import { useSuspenseQuery } from '@tanstack/react-query'
import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Disclosure from '../../../shared/ui/Disclosure/Disclosure.jsx'
import IconButton from '../../../shared/ui/IconButton/IconButton.jsx'
import { PlusIcon } from '../../../shared/ui/icons/index.js'
import { useDeleteCategory } from '../../events/mutations/useDeleteCategory.js'
import { categoriesQueryOptions } from '../../events/queries/categoriesQueryOptions.js'
import { FOCUS_FALLBACK_ATTRIBUTE, SETTINGS_DIALOGS } from '../calendarSettingsView.constants.js'
import { useRowFocusFallback } from '../hooks/useRowFocusFallback.js'
import { toCalendarSettingsErrorKey } from '../toCalendarSettingsErrorKey.js'
import CategoryDialog from './CategoryDialog.jsx'
import CategoryRow from './CategoryRow.jsx'
import ConfirmDialog from './ConfirmDialog.jsx'
import LiveStatus from './LiveStatus.jsx'
import SettingsList from './SettingsList.jsx'
import styles from './CategoriesSection.module.css'

const fallbackProps = { [FOCUS_FALLBACK_ATTRIBUTE]: '' }

const CategoriesSection = ({ calendarId, canManage }) => {
  const { t } = useTranslation('calendarSettings')
  const { data: categories } = useSuspenseQuery(categoriesQueryOptions(calendarId))
  const deleteCategory = useDeleteCategory()
  const { containerRef, rememberFallback, restoreFocus } = useRowFocusFallback()
  const [status, setStatus] = useState('')
  const [dialog, setDialog] = useState({ kind: SETTINGS_DIALOGS.none, categoryId: null, name: '', key: 0 })
  const selected = categories.find((category) => category.id === dialog.categoryId) ?? null
  const isFormOpen = dialog.kind === SETTINGS_DIALOGS.create || (dialog.kind === SETTINGS_DIALOGS.edit && Boolean(selected))

  const openDialog = (kind, categoryId = null) => {
    const category = categories.find((item) => item.id === categoryId)

    deleteCategory.reset()
    setStatus('')
    setDialog((current) => ({ kind, categoryId, name: category?.title ?? '', key: current.key + 1 }))
  }

  const closeDialog = () => setDialog((current) => ({ ...current, kind: SETTINGS_DIALOGS.none }))

  const handleDelete = () => {
    const { categoryId } = dialog

    rememberFallback(
      categories.map((category) => category.id),
      categoryId,
    )
    deleteCategory.mutateAsync({ calendarId, categoryId }).then(
      () => {
        closeDialog()
        setStatus(t('categories.deleted'))
        restoreFocus()
      },
      () => undefined,
    )
  }

  return (
    <div ref={containerRef}>
      <Disclosure
        title={t('categories.title')}
        headingLevel={2}
        defaultOpen
        actions={
          canManage && (
            <IconButton
              label={t('categories.add')}
              icon={<PlusIcon />}
              onClick={() => openDialog(SETTINGS_DIALOGS.create)}
              {...fallbackProps}
            />
          )
        }
      >
        {categories.length > 0 ? (
          <SettingsList className={styles.list}>
            {categories.map((category) => (
              <CategoryRow
                key={category.id}
                category={category}
                canManage={canManage}
                onEdit={(categoryId) => openDialog(SETTINGS_DIALOGS.edit, categoryId)}
                onDelete={(categoryId) => openDialog(SETTINGS_DIALOGS.delete, categoryId)}
              />
            ))}
          </SettingsList>
        ) : (
          <p className={styles.empty} tabIndex={-1} {...fallbackProps}>
            {canManage ? t('categories.emptyManage') : t('categories.empty')}
          </p>
        )}
        <LiveStatus className={styles.status}>{status}</LiveStatus>
        {canManage && (
          <>
            <CategoryDialog
              key={dialog.key}
              open={isFormOpen}
              calendarId={calendarId}
              category={dialog.kind === SETTINGS_DIALOGS.create ? null : selected}
              onClose={closeDialog}
            />
            <ConfirmDialog
              open={dialog.kind === SETTINGS_DIALOGS.delete && Boolean(selected)}
              onClose={closeDialog}
              onConfirm={handleDelete}
              title={t('deleteCategory.title', { name: isolate(dialog.name) })}
              description={t('deleteCategory.description')}
              confirmLabel={t('deleteCategory.confirm')}
              pendingLabel={t('deleteCategory.pending')}
              isPending={deleteCategory.isPending}
              error={deleteCategory.error && t(toCalendarSettingsErrorKey(deleteCategory.error))}
            />
          </>
        )}
      </Disclosure>
    </div>
  )
}

export default CategoriesSection
