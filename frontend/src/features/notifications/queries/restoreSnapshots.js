export const restoreSnapshots = (queryClient, snapshots) =>
  snapshots.forEach(([queryKey, data]) => queryClient.setQueryData(queryKey, data))
