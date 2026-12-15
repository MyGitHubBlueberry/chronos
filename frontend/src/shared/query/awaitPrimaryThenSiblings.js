import { SETTLED_REJECTED } from './queryClient.constants.js'

export const awaitPrimaryThenSiblings = async (primary, siblings) => {
  const settledSiblings = Promise.allSettled(siblings)

  await primary

  const failure = (await settledSiblings).find((result) => result.status === SETTLED_REJECTED)

  if (failure) throw failure.reason
}
