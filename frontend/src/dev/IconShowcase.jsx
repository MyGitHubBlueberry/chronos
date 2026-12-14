import showcaseMessages from '../locales/en/uiShowcase.json'
import { SHOWCASE_AUTH_ICON_NAMES, SHOWCASE_HERO_ICON, SHOWCASE_ICON_SIZES, SHOWCASE_ICONS } from './dev.constants.js'

const { icons } = showcaseMessages

const authIcons = SHOWCASE_ICONS.filter(({ name }) => SHOWCASE_AUTH_ICON_NAMES.includes(name))

const IconShowcase = () => (
  <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
    <h2>{icons.heading}</h2>
    <p className="text-footnote">{icons.sizes}</p>
    <ul
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
        gap: 'var(--spacing-md)',
        margin: 0,
        padding: 0,
        listStyle: 'none',
      }}
    >
      {SHOWCASE_ICONS.map(({ name, Icon }) => (
        <li
          key={name}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 'var(--spacing-sm)',
            padding: 'var(--spacing-md)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', minBlockSize: '32px' }}>
            {SHOWCASE_ICON_SIZES.map((size) => (
              <Icon key={size} size={size} />
            ))}
          </div>
          <code className="text-footnote">{name}</code>
        </li>
      ))}
    </ul>
    <h3>{icons.authHeading}</h3>
    <ul
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 'var(--spacing-xl)',
        margin: 0,
        padding: 0,
        listStyle: 'none',
        color: 'var(--color-accent)',
      }}
    >
      {authIcons.map(({ name, Icon }) => (
        <li key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
          <Icon size={SHOWCASE_HERO_ICON.size} strokeWidth={SHOWCASE_HERO_ICON.strokeWidth} />
          <code className="text-footnote">{name}</code>
        </li>
      ))}
    </ul>
  </section>
)

export default IconShowcase
