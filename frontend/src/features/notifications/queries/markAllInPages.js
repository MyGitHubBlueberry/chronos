export const markAllInPages = (data) =>
  data && {
    ...data,
    pages: data.pages.map((page) => ({
      ...page,
      data: page.data.map((notification) => ({ ...notification, isRead: true, canRespond: false })),
    })),
  }
