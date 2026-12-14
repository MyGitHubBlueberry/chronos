import { useState } from 'react'
import Avatar from '../shared/ui/Avatar/Avatar.jsx'
import { AVATAR_SIZES } from '../shared/ui/Avatar/Avatar.constants.js'
import Disclosure from '../shared/ui/Disclosure/Disclosure.jsx'
import IconButton from '../shared/ui/IconButton/IconButton.jsx'
import Switch from '../shared/ui/Switch/Switch.jsx'
import { PlusIcon } from '../shared/ui/icons/index.js'
import showcaseMessages from '../locales/en/uiShowcase.json'
import {
  SHOWCASE_DISCLOSURE_EXCLUSIVE_NAME,
  SHOWCASE_DISCLOSURE_STACK_STYLE,
  SHOWCASE_MEMBER_LIST_STYLE,
  SHOWCASE_MEMBER_ROW_STYLE,
  SHOWCASE_SECTION_STYLE,
} from './dev.constants.js'

const { disclosures, searchFields } = showcaseMessages

const DisclosureShowcase = () => {
  const [categories, setCategories] = useState(disclosures.categories.items)

  const addCategory = () =>
    setCategories((current) => [...current, `${disclosures.categories.newCategory} ${current.length + 1}`])

  return (
    <section style={SHOWCASE_SECTION_STYLE}>
      <h2>{disclosures.heading}</h2>
      <p className="text-footnote">{disclosures.hint}</p>
      <div style={SHOWCASE_DISCLOSURE_STACK_STYLE}>
        <Disclosure title={disclosures.preferences.title} defaultOpen>
          <Switch label={disclosures.preferences.weekNumbers} defaultChecked />
          <Switch label={disclosures.preferences.declined} />
        </Disclosure>
        <Disclosure title={disclosures.members.title} name={SHOWCASE_DISCLOSURE_EXCLUSIVE_NAME}>
          <ul style={SHOWCASE_MEMBER_LIST_STYLE}>
            {searchFields.memberNames.map((memberName) => (
              <li key={memberName} style={SHOWCASE_MEMBER_ROW_STYLE}>
                <Avatar name={memberName} size={AVATAR_SIZES.sm} decorative />
                {memberName}
              </li>
            ))}
          </ul>
        </Disclosure>
        <Disclosure
          title={disclosures.categories.title}
          name={SHOWCASE_DISCLOSURE_EXCLUSIVE_NAME}
          actions={<IconButton label={disclosures.categories.add} icon={<PlusIcon />} onClick={addCategory} />}
        >
          <ul style={SHOWCASE_MEMBER_LIST_STYLE}>
            {categories.map((category) => (
              <li key={category} style={SHOWCASE_MEMBER_ROW_STYLE}>
                {category}
              </li>
            ))}
          </ul>
        </Disclosure>
      </div>
    </section>
  )
}

export default DisclosureShowcase
