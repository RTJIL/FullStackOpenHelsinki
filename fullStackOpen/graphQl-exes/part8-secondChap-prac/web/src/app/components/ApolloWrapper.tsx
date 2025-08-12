'use client'

import { useSubscription } from '@apollo/client'
import { ApolloProvider } from '@apollo/client'
import React from 'react'
import client from '@home/graphql/apolloClient'
import queries from '@home/graphql/queries'

export default function ApolloWrapper({
  children,
}: {
  children: React.ReactNode
}) {
   useSubscription(queries.BOOK_ADDED, {
    client,
    onData: ({ data }) => {
      if (!data.data) return
      const bookAdded = data.data.bookAdded
      alert(`New book added: ${bookAdded.name}`)

      client.cache.updateQuery(
        { query: queries.getAllBooks },
        ({ allBooks }) => {
          if (!allBooks.find((b) => b.id === bookAdded.id)) {
            return { allBooks: allBooks.concat(bookAdded) }
          }
          return { allBooks }
        }
      )
    },
  })

  return <ApolloProvider client={client}>{children}</ApolloProvider>
}
