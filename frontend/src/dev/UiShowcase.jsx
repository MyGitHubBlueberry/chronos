import Button from '../shared/ui/Button/Button.jsx'

function UiShowcase() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-md)', padding: 'var(--spacing-lg)' }}>
      <Button>Primary</Button>
      <Button variant="default">Default</Button>
      <Button disabled>Disabled</Button>
    </div>
  )
}

export default UiShowcase
