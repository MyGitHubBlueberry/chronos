import { useState } from 'react'
import SearchField from '../shared/ui/SearchField/SearchField.jsx'
import Avatar from '../shared/ui/Avatar/Avatar.jsx'
import { AVATAR_SIZES } from '../shared/ui/Avatar/Avatar.constants.js'
import showcaseMessages from '../locales/en/uiShowcase.json'
import {
  SHOWCASE_MEMBER_LIST_STYLE,
  SHOWCASE_MEMBER_ROW_STYLE,
  SHOWCASE_SEARCH_FIELD_STYLE,
  SHOWCASE_SECTION_STYLE,
} from './dev.constants.js'

const { searchFields } = showcaseMessages

const SearchFieldShowcase = () => {
  const [query, setQuery] = useState('')
  const normalizedQuery = query.trim().toLocaleLowerCase()
  const members = searchFields.memberNames.filter((name) => name.toLocaleLowerCase().includes(normalizedQuery))

  return (
    <section style={SHOWCASE_SECTION_STYLE}>
      <h2>{searchFields.heading}</h2>
      <div style={SHOWCASE_SEARCH_FIELD_STYLE}>
        <h3>{searchFields.empty}</h3>
        <SearchField
          label={searchFields.calendars.label}
          placeholder={searchFields.calendars.placeholder}
          clearLabel={searchFields.clear}
        />
        <h3>{searchFields.filled}</h3>
        <SearchField
          label={searchFields.categories.label}
          placeholder={searchFields.categories.placeholder}
          clearLabel={searchFields.clear}
          defaultValue={searchFields.categories.value}
        />
        <h3>{searchFields.controlled}</h3>
        <SearchField
          label={searchFields.members.label}
          placeholder={searchFields.members.placeholder}
          clearLabel={searchFields.clear}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <ul style={SHOWCASE_MEMBER_LIST_STYLE} aria-live="polite">
          {members.map((name) => (
            <li key={name} style={SHOWCASE_MEMBER_ROW_STYLE}>
              <Avatar name={name} size={AVATAR_SIZES.sm} decorative />
              {name}
            </li>
          ))}
          {members.length === 0 && <li style={SHOWCASE_MEMBER_ROW_STYLE}>{searchFields.noResults}</li>}
        </ul>
      </div>
    </section>
  )
}

export default SearchFieldShowcase
