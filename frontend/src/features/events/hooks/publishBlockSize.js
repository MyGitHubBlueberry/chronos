const publishers = new Map()

const createPublisher = (property) => (element) => {
  if (!element) return undefined

  const root = document.documentElement
  const observer = new ResizeObserver(([entry]) => {
    const [box] = entry.borderBoxSize

    root.style.setProperty(property, `${Math.ceil(box.blockSize)}px`)
  })

  observer.observe(element, { box: 'border-box' })

  return () => {
    observer.disconnect()
    root.style.removeProperty(property)
  }
}

export const publishBlockSize = (property) => {
  if (!publishers.has(property)) publishers.set(property, createPublisher(property))

  return publishers.get(property)
}
