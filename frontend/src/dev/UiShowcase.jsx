import Button from '../shared/ui/Button/Button.jsx'
import Input from '../shared/ui/Input/Input.jsx'
import Link from '../shared/ui/Link/Link.jsx'

function UiShowcase() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xl)', padding: 'var(--spacing-lg)' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-md)' }}>
        <Button>Primary</Button>
        <Button variant="default">Default</Button>
        <Button disabled>Disabled</Button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)', maxInlineSize: '360px' }}>
        <Input label="Login:" name="login" placeholder="Enter your login" autoComplete="username" />
        <Input
          label="Password:"
          name="password"
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          error="Incorrect login or password"
        />
        <Input label="Disabled:" placeholder="Not editable" disabled />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
        <Link href="#">Standalone link</Link>
        <p className="text-footnote">
          Forgot password? <Link href="#">Reset it.</Link>
        </p>
      </div>
    </div>
  )
}

export default UiShowcase
