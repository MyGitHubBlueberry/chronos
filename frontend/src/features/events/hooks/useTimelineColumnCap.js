import { useLayoutEffect, useRef, useState } from 'react'
import { DAY_TIMELINE_COLUMN_OPTIONS } from '../calendarView.constants.js'

const columnCapFor = (width, { minWidth, minColumns, maxColumns }) =>
  width === null ? minColumns : Math.min(maxColumns, Math.max(minColumns, Math.floor(width / minWidth)))

export const useTimelineColumnCap = (options = DAY_TIMELINE_COLUMN_OPTIONS) => {
  const areaRef = useRef(null)
  const [width, setWidth] = useState(null)

  useLayoutEffect(() => {
    const area = areaRef.current
    if (!area) return undefined

    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(area)

    return () => observer.disconnect()
  }, [])

  return { areaRef, columnCap: columnCapFor(width, options) }
}
