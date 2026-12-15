export const notificationKeys = Object.freeze({
  all: ['notifications'],
  lists: ['notifications', 'list'],
  list: (showRead) => ['notifications', 'list', { showRead }],
  unreadCount: ['notifications', 'unreadCount'],
})

export const notificationMutationKeys = Object.freeze({
  markRead: ['notifications', 'markRead'],
  markAllRead: ['notifications', 'markAllRead'],
  respondToInvite: ['notifications', 'respondToInvite'],
})
