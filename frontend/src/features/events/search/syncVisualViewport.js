import { EVENT_SEARCH_VIEWPORT_HEIGHT_PROPERTY } from './eventSearch.constants.js'

export const syncVisualViewport = (element) => {
  const viewport = window.visualViewport

  if (!viewport) return

  element.style.setProperty(EVENT_SEARCH_VIEWPORT_HEIGHT_PROPERTY, `${viewport.height}px`)
}
