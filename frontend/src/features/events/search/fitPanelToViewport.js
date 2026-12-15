import {
  EVENT_SEARCH_AVAILABLE_PROPERTY,
  EVENT_SEARCH_MIN_PANEL_PX,
  EVENT_SEARCH_VIEWPORT_MARGIN_PX,
} from './eventSearch.constants.js'

export const fitPanelToViewport = (panel) => {
  const available = window.innerHeight - panel.getBoundingClientRect().top - EVENT_SEARCH_VIEWPORT_MARGIN_PX

  panel.style.setProperty(EVENT_SEARCH_AVAILABLE_PROPERTY, `${Math.max(available, EVENT_SEARCH_MIN_PANEL_PX)}px`)
}
