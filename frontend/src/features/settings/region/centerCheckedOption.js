export const centerCheckedOption = (list) => {
  const option = list?.querySelector('input:checked')?.closest('li')

  if (!option) return

  list.scrollTop = option.offsetTop - (list.clientHeight - option.offsetHeight) / 2
}
