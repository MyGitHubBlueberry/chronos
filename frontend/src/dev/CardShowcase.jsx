import { Link as RouterLink } from 'react-router'
import Card from '../shared/ui/Card/Card.jsx'
import { CARD_PADDINGS } from '../shared/ui/Card/Card.constants.js'
import showcaseMessages from '../locales/en/uiShowcase.json'
import {
  DEV_ROUTES,
  SHOWCASE_CARD_ACCENTS,
  SHOWCASE_CARD_GRID_STYLE,
  SHOWCASE_CARD_META_STYLE,
  SHOWCASE_CARD_TITLE_STYLE,
  SHOWCASE_SECTION_STYLE,
} from './dev.constants.js'

const { cards } = showcaseMessages

const CardShowcase = () => (
  <section style={SHOWCASE_SECTION_STYLE}>
    <h2>{cards.heading}</h2>
    <h3>{cards.plain}</h3>
    <div style={SHOWCASE_CARD_GRID_STYLE}>
      <Card as="article">
        <p style={SHOWCASE_CARD_TITLE_STYLE}>{cards.eventTitle}</p>
        <p style={SHOWCASE_CARD_META_STYLE}>{cards.eventMeta}</p>
      </Card>
    </div>
    <h3>{cards.interactive}</h3>
    <div style={SHOWCASE_CARD_GRID_STYLE}>
      <Card as={RouterLink} to={DEV_ROUTES.ui}>
        <span style={SHOWCASE_CARD_TITLE_STYLE}>{cards.linkTitle}</span>
        <span style={SHOWCASE_CARD_META_STYLE}>{cards.linkMeta}</span>
      </Card>
      <Card as={RouterLink} to={DEV_ROUTES.ui} accent={SHOWCASE_CARD_ACCENTS.work}>
        <span style={SHOWCASE_CARD_TITLE_STYLE}>{cards.workTitle}</span>
        <span style={SHOWCASE_CARD_META_STYLE}>{cards.workMeta}</span>
      </Card>
    </div>
    <h3>{cards.accent}</h3>
    <div style={SHOWCASE_CARD_GRID_STYLE}>
      <Card as="article" accent={SHOWCASE_CARD_ACCENTS.event}>
        <p style={SHOWCASE_CARD_TITLE_STYLE}>{cards.eventTitle}</p>
        <p style={SHOWCASE_CARD_META_STYLE}>{cards.eventMeta}</p>
      </Card>
      <Card as="article" accent={SHOWCASE_CARD_ACCENTS.work}>
        <p style={SHOWCASE_CARD_TITLE_STYLE}>{cards.workTitle}</p>
        <p style={SHOWCASE_CARD_META_STYLE}>{cards.workMeta}</p>
      </Card>
    </div>
    <h3>{cards.muted}</h3>
    <div style={SHOWCASE_CARD_GRID_STYLE}>
      <Card as="article" accent={SHOWCASE_CARD_ACCENTS.family} muted>
        <p style={SHOWCASE_CARD_TITLE_STYLE}>{cards.familyTitle}</p>
        <p style={SHOWCASE_CARD_META_STYLE}>{cards.familyMeta}</p>
      </Card>
      <Card as={RouterLink} to={DEV_ROUTES.ui} accent={SHOWCASE_CARD_ACCENTS.family} muted>
        <span style={SHOWCASE_CARD_TITLE_STYLE}>{cards.familyTitle}</span>
        <span style={SHOWCASE_CARD_META_STYLE}>{cards.familyMeta}</span>
      </Card>
    </div>
    <h3>{cards.paddings}</h3>
    <div style={SHOWCASE_CARD_GRID_STYLE}>
      <Card as="article" padding={CARD_PADDINGS.md}>
        <p style={SHOWCASE_CARD_TITLE_STYLE}>{cards.paddingMd}</p>
        <p style={SHOWCASE_CARD_META_STYLE}>{cards.paddingMeta}</p>
      </Card>
      <Card as="article" padding={CARD_PADDINGS.lg}>
        <p style={SHOWCASE_CARD_TITLE_STYLE}>{cards.paddingLg}</p>
        <p style={SHOWCASE_CARD_META_STYLE}>{cards.paddingMeta}</p>
      </Card>
    </div>
  </section>
)

export default CardShowcase
