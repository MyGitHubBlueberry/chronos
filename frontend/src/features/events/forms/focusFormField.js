export const focusFormField = (form, name) => {
  const element = form?.elements.namedItem(name)
  const target = element instanceof RadioNodeList ? ([...element].find((item) => item.checked) ?? element[0]) : element

  target?.focus()
}
