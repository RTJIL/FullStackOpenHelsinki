'use client'

import { ApolloProvider } from '@apollo/client'
import React from 'react'
import client from '@home/graphql/apolloClient'

export default function ApolloWrapper({
  children,
}: {
  children: React.ReactNode
}) {
  return <ApolloProvider client={client}>{children}</ApolloProvider>
}
