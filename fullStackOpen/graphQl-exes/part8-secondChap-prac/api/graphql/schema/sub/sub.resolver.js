import { PubSub } from 'graphql-subscriptions'

export const pubsub = new PubSub()

export default {
  Subscription: {
    bookAdded: {
      subscribe: () => {
        return pubsub.asyncIterableIterator('BOOK_ADDED')
      },
    },
  },
}
