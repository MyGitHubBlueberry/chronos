import { useRef, useState } from 'react'
import Button from '../shared/ui/Button/Button.jsx'
import Dialog from '../shared/ui/Dialog/Dialog.jsx'
import { DIALOG_SIZES } from '../shared/ui/Dialog/Dialog.constants.js'
import Input from '../shared/ui/Input/Input.jsx'
import Switch from '../shared/ui/Switch/Switch.jsx'
import showcaseMessages from '../locales/en/uiShowcase.json'
import { SHOWCASE_DIALOGS, SHOWCASE_ROW_STYLE, SHOWCASE_SECTION_STYLE } from './dev.constants.js'

const { dialogs } = showcaseMessages

const DialogShowcase = () => {
  const [openDialog, setOpenDialog] = useState(null)
  const nameInputRef = useRef(null)
  const closeDialog = () => setOpenDialog(null)

  return (
    <section style={SHOWCASE_SECTION_STYLE}>
      <h2>{dialogs.heading}</h2>
      <p className="text-footnote">{dialogs.hint}</p>
      <div style={SHOWCASE_ROW_STYLE}>
        <Button variant="default" onClick={() => setOpenDialog(SHOWCASE_DIALOGS.confirm)}>
          {dialogs.confirm.trigger}
        </Button>
        <Button variant="default" onClick={() => setOpenDialog(SHOWCASE_DIALOGS.form)}>
          {dialogs.form.trigger}
        </Button>
        <Button variant="default" onClick={() => setOpenDialog(SHOWCASE_DIALOGS.locked)}>
          {dialogs.locked.trigger}
        </Button>
      </div>
      <Dialog
        open={openDialog === SHOWCASE_DIALOGS.confirm}
        onClose={closeDialog}
        title={dialogs.confirm.title}
        description={dialogs.confirm.description}
        closeLabel={dialogs.close}
        size={DIALOG_SIZES.sm}
        actions={
          <>
            <Button variant="default" onClick={closeDialog}>
              {dialogs.cancel}
            </Button>
            <Button onClick={closeDialog}>{dialogs.confirm.action}</Button>
          </>
        }
      />
      <Dialog
        open={openDialog === SHOWCASE_DIALOGS.form}
        onClose={closeDialog}
        title={dialogs.form.title}
        description={dialogs.form.description}
        closeLabel={dialogs.close}
        initialFocusRef={nameInputRef}
        actions={
          <>
            <Button variant="default" onClick={closeDialog}>
              {dialogs.cancel}
            </Button>
            <Button onClick={closeDialog}>{dialogs.form.save}</Button>
          </>
        }
      >
        <Input
          ref={nameInputRef}
          label={dialogs.form.nameLabel}
          placeholder={dialogs.form.namePlaceholder}
          defaultValue={dialogs.form.nameValue}
        />
        <Switch label={dialogs.form.notify} defaultChecked />
      </Dialog>
      <Dialog
        open={openDialog === SHOWCASE_DIALOGS.locked}
        onClose={closeDialog}
        title={dialogs.locked.title}
        description={dialogs.locked.description}
        closeLabel={dialogs.close}
        size={DIALOG_SIZES.sm}
        dismissible={false}
        actions={
          <>
            <Button variant="default" onClick={closeDialog}>
              {dialogs.locked.keep}
            </Button>
            <Button onClick={closeDialog}>{dialogs.locked.discard}</Button>
          </>
        }
      />
    </section>
  )
}

export default DialogShowcase
