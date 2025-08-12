'use client'

import styles from './app.module.css'
import queries from '@/graphql/queries'
import { useQuery, useApolloClient, useSubscription } from '@apollo/client'
import { useState } from 'react'
import Persons from '../Persons'
import PersonForm from '../PersonForm'
import PhoneForm from '../PhoneForm'
import Notify from '../Notify'
import LoginForm from '../Login'

import type { ApolloCache } from '@apollo/client'

export const updateCache = (
  cache: ApolloCache<any>,
  query: any,
  addedPerson: any
) => {
  // helper that is used to eliminate saving same person twice
  const uniqByName = (a: Array<{ name: string }>) => {
    let seen = new Set()
    return a.filter((item) => {
      let k = item.name
      return seen.has(k) ? false : seen.add(k)
    })
  }

  cache.updateQuery(query, ({ allPersons }) => {
    return {
      allPersons: uniqByName(allPersons.concat(addedPerson)),
    }
  })
}

export default function App() {
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const result = useQuery(queries.getAllPersons)
  const client = useApolloClient()

  /* { pollInterval: 2000 } */

  console.log('Result', result.data)

  useSubscription(queries.PERSON_ADDED, {
    onData: ({ data, client }) => {
      const addedPerson = data.data.personAdded
      notify(`${addedPerson.name} added`)
      updateCache(client.cache, { query: queries.getAllPersons }, addedPerson)

      client.cache.updateQuery(
        { query: queries.getAllPersons },
        ({ allPersons }) => {
          return {
            allPersons: allPersons.concat(addedPerson),
          }
        }
      )
    },
  })

  const notify = (message: string) => {
    setErrorMessage(message)
    setTimeout(() => {
      setErrorMessage(null)
    }, 10000)
  }

  const logout = () => {
    setToken(null)
    localStorage.clear()
    client.resetStore()
  }

  if (!token) {
    return (
      <div>
        <Notify errorMessage={errorMessage} />
        <h2>Login</h2>
        <LoginForm setToken={setToken} setError={notify} />
      </div>
    )
  }

  if (result.loading) {
    return <div>loading...</div>
  }

  return (
    <div className={styles.container}>
      <Notify errorMessage={errorMessage} />
      <button onClick={logout}>logout</button>
      <Persons persons={result.data.allPersons} />
      <PersonForm setError={notify} />
      <PhoneForm setError={notify} />
    </div>
  )
}
