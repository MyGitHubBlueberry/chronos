export const neighbourIds = (ids, id) => {
  const index = ids.indexOf(id)

  return index === -1 ? [] : [ids[index + 1], ids[index - 1]].filter(Boolean)
}
