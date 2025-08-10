import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client'
import { setContext } from '@apollo/client/link/context'

const authLink = setContext((_, { headers }) => {
  const token = localStorage.getItem('phonenumbers-user-token')
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : null,
    },
  }
})

const httpLink = createHttpLink({
  uri: 'http://localhost:4000',
})

const createApolloClient = () => {
  return new ApolloClient({
    // uri: 'http://localhost:4000',
    cache: new InMemoryCache(),
    link: authLink.concat(httpLink),
  })
}

const client = createApolloClient()

export default client
