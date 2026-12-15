export const flattenPages = (data) => [
  ...new Map((data?.pages ?? []).flatMap((page) => page.data).map((notification) => [notification.id, notification])).values(),
]
