export const resolveActiveCategory = (categories, categoryId) =>
  categoryId && categories.some((category) => category.id === categoryId) ? categoryId : null
