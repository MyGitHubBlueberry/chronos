import { useId, useRef, useState } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Input from '../../../shared/ui/Input/Input.jsx'
import { COPY_STATES } from '../calendarSettingsView.constants.js'
import LiveStatus from './LiveStatus.jsx'
import styles from './JoinLinkResult.module.css'

const writeToClipboard = (text) =>
  navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject(new Error())

const JoinLinkResult = ({ url }) => {
  const { t } = useTranslation('calendarSettings')
  const noteId = useId()
  const inputRef = useRef(null)
  const [copyState, setCopyState] = useState(COPY_STATES.idle)

  const handleCopy = async () => {
    try {
      await writeToClipboard(url)
      setCopyState(COPY_STATES.copied)
    } catch {
      inputRef.current?.focus()
      inputRef.current?.select()
      setCopyState(COPY_STATES.failed)
    }
  }

  const statusText = {
    [COPY_STATES.idle]: '',
    [COPY_STATES.copied]: t('joinLink.copiedStatus'),
    [COPY_STATES.failed]: t('joinLink.copyFailed'),
  }[copyState]

  return (
    <div className={styles.result}>
      <p id={noteId} className={styles.note}>
        {t('joinLink.note')}
      </p>
      <div className={styles.row}>
        <Input
          ref={inputRef}
          className={styles.field}
          label={t('joinLink.label')}
          value={url}
          readOnly
          spellCheck={false}
          aria-describedby={noteId}
          onFocus={(event) => event.target.select()}
        />
        <Button className={styles.copy} autoFocus aria-describedby={noteId} onClick={handleCopy}>
          {copyState === COPY_STATES.copied ? t('joinLink.copied') : t('joinLink.copy')}
        </Button>
      </div>
      <LiveStatus>{statusText}</LiveStatus>
    </div>
  )
}

export default JoinLinkResult
