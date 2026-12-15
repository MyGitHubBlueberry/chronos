import { useLayoutEffect, useRef, useState } from 'react'
import { TIMELINE_COLUMN_MIN_WIDTH_PX, TIMELINE_MAX_COLUMNS, TIMELINE_MIN_COLUMNS } from '../calendarView.constants.js'

const columnCapFor = (width) =>
  Math.min(TIMELINE_MAX_COLUMNS, Math.max(TIMELINE_MIN_COLUMNS, Math.floor(width / TIMELINE_COLUMN_MIN_WIDTH_PX)))

export const useTimelineColumnCap = () => {
  const areaRef = useRef(null)
  const [columnCap, setColumnCap] = useState(TIMELINE_MIN_COLUMNS)

  useLayoutEffect(() => {
    const area = areaRef.current
    if (!area) return undefined

    const observer = new ResizeObserver(([entry]) => setColumnCap(columnCapFor(entry.contentRect.width)))
    observer.observe(area)

    return () => observer.disconnect()
  }, [])

  return { areaRef, columnCap }
}
