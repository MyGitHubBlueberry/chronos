import Button from '../shared/ui/Button/Button.jsx'
import Input from '../shared/ui/Input/Input.jsx'
import Link from '../shared/ui/Link/Link.jsx'
import IconShowcase from './IconShowcase.jsx'
import IconButtonShowcase from './IconButtonShowcase.jsx'
import SwitchShowcase from './SwitchShowcase.jsx'
import SegmentedControlShowcase from './SegmentedControlShowcase.jsx'
import CheckboxShowcase from './CheckboxShowcase.jsx'
import ChipShowcase from './ChipShowcase.jsx'
import AuthTabsShowcase from './AuthTabsShowcase.jsx'
import SearchFieldShowcase from './SearchFieldShowcase.jsx'
import EventSearchShowcase from './EventSearchShowcase.jsx'
import CardShowcase from './CardShowcase.jsx'
import AvatarShowcase from './AvatarShowcase.jsx'
import FabShowcase from './FabShowcase.jsx'
import DialogShowcase from './DialogShowcase.jsx'
import BottomSheetShowcase from './BottomSheetShowcase.jsx'
import DisclosureShowcase from './DisclosureShowcase.jsx'
import YearGridShowcase from './YearGridShowcase.jsx'
import MonthGridShowcase from './MonthGridShowcase.jsx'
import showcaseMessages from '../locales/en/uiShowcase.json'

const { buttons, inputs, links } = showcaseMessages

const UiShowcase = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xl)', padding: 'var(--spacing-lg)' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-md)' }}>
      <Button>{buttons.primary}</Button>
      <Button variant="default">{buttons.default}</Button>
      <Button variant="destructive">{buttons.destructive}</Button>
      <Button disabled>{buttons.disabled}</Button>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)', maxInlineSize: '360px' }}>
      <Input label={inputs.login.label} name="login" placeholder={inputs.login.placeholder} autoComplete="username" />
      <Input
        label={inputs.password.label}
        name="password"
        type="password"
        placeholder={inputs.password.placeholder}
        autoComplete="current-password"
        error={inputs.password.error}
        showPasswordLabel={inputs.password.showPassword}
        hidePasswordLabel={inputs.password.hidePassword}
      />
      <Input label={inputs.disabled.label} placeholder={inputs.disabled.placeholder} disabled />
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
      <Link href="#">{links.standalone}</Link>
      <p className="text-footnote">
        {links.forgotPrompt} <Link href="#">{links.reset}</Link>
      </p>
    </div>
    <IconButtonShowcase />
    <SwitchShowcase />
    <SegmentedControlShowcase />
    <CheckboxShowcase />
    <ChipShowcase />
    <AuthTabsShowcase />
    <SearchFieldShowcase />
    <EventSearchShowcase />
    <CardShowcase />
    <AvatarShowcase />
    <FabShowcase />
    <DialogShowcase />
    <BottomSheetShowcase />
    <DisclosureShowcase />
    <YearGridShowcase />
    <MonthGridShowcase />
    <IconShowcase />
  </div>
)

export default UiShowcase
