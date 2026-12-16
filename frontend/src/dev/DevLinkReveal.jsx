import { useId, useRef, useState } from 'react'
import Button from '../shared/ui/Button/Button.jsx'
import Input from '../shared/ui/Input/Input.jsx'
import styles from './DevLinkReveal.module.css'

const COPY_STATES = { idle: 'idle', copied: 'copied', failed: 'failed' }

const writeToClipboard = (text) =>
  navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject(new Error())

const DevLinkReveal = ({ url, label = 'Dev: skip email, use this link instead' }) => {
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
    [COPY_STATES.copied]: 'Copied.',
    [COPY_STATES.failed]: 'Copy failed, link selected instead.',
  }[copyState]

  return (
    <div className={styles.panel}>
      <p id={noteId} className={styles.note}>
        {label}
      </p>
      <div className={styles.row}>
        <Input
          ref={inputRef}
          className={styles.field}
          value={url}
          readOnly
          spellCheck={false}
          aria-describedby={noteId}
          onFocus={(event) => event.target.select()}
        />
        <Button className={styles.action} aria-describedby={noteId} onClick={handleCopy}>
          {copyState === COPY_STATES.copied ? 'Copied' : 'Copy'}
        </Button>
        <Button as="a" href={url} target="_blank" rel="noreferrer" variant="default" className={styles.action}>
          Open
        </Button>
      </div>
      <p role="status" className={styles.status}>
        {statusText}
      </p>
    </div>
  )
}

export default DevLinkReveal
