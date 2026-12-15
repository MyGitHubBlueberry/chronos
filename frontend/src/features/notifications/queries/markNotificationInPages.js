export const markNotificationInPages = (data, id) =>
  data && {
    ...data,
    pages: data.pages.map((page) => ({
      ...page,
      data: page.data.map((notification) =>
        notification.id === id ? { ...notification, isRead: true, canRespond: false } : notification,
      ),
    })),
  }
