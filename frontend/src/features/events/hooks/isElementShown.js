export const isElementShown = (element) => Boolean(element?.checkVisibility?.() ?? element?.offsetParent)
