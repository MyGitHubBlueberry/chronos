export const findRegionFocusTarget = (form, field) =>
  form?.querySelector(`input[name="${field}"]:checked`) ??
  form?.querySelector(`[data-region-field="${field}"] input[type="search"]`)
