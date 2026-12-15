import { TIMELINE_STYLE_PROPERTIES } from '../calendarView.constants.js'

export const timelineBlockStyle = (segment) =>
  segment
    ? {
        [TIMELINE_STYLE_PROPERTIES.top]: segment.top,
        [TIMELINE_STYLE_PROPERTIES.height]: segment.height,
        [TIMELINE_STYLE_PROPERTIES.column]: segment.column,
        [TIMELINE_STYLE_PROPERTIES.columns]: segment.columns,
      }
    : {}
