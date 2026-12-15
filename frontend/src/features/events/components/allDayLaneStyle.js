import { TIMELINE_STYLE_PROPERTIES } from '../calendarView.constants.js'

export const allDayLaneStyle = (lane) =>
  lane
    ? {
        [TIMELINE_STYLE_PROPERTIES.laneRow]: lane.lane + 1,
        [TIMELINE_STYLE_PROPERTIES.laneStart]: lane.startIndex + 1,
        [TIMELINE_STYLE_PROPERTIES.laneEnd]: lane.endIndex + 2,
      }
    : {}
