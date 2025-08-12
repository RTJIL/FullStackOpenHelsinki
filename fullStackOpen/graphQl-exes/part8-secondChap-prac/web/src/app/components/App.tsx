'use client'

import styles from './app.module.css'
import Link from 'next/link'
import { useApolloClient, useSubscription } from '@apollo/client'
import { useEffect, useState } from 'react'

import type { ApolloCache } from '@apollo/client'
import queries from '@home/graphql/queries'

export const updateCache = (
  cache: ApolloCache<any>,
  query: any,
  bookAdded: any
) => {
  // helper that is used to eliminate saving same person twice
  const uniqByName = (a: Array<{ name: string }>) => {
    let seen = new Set()
    return a.filter((item) => {
      let k = item.name
      return seen.has(k) ? false : seen.add(k)
    })
  }

  cache.updateQuery(query, ({ allBooks }) => {
    return {
      allBooks: uniqByName((allBooks ?? []).concat(bookAdded)),
    }
  })
}

export default function App() {
  const [token, setToken] = useState<string | null>(null)
  const client = useApolloClient()

  /* useSubscription(queries.BOOK_ADDED, {
    onData: ({ data, client }) => {
      console.log('Subscription data received:', data)
      const bookAdded = data.data.bookAdded
      alert(`${bookAdded.name}`)
      updateCache(client.cache, { query: queries.getAllBooks }, bookAdded)

      client.cache.updateQuery(
        { query: queries.getAllBooks },
        ({ allBooks }) => {
          return {
            allBooks: (allBooks ?? []).concat(bookAdded),
          }
        }
      )
    },
  })
 */
  useEffect(() => {
    const savedToken = localStorage.getItem('phonenumbers-user-token')
    if (savedToken) {
      setToken(savedToken)
    }
  }, [])

  const logout = () => {
    setToken(null)
    localStorage.clear()
    client.resetStore()
  }

  return (
    <div className={styles.container}>
      <Link href={'/authors'} className="link">
        Authors
      </Link>

      <Link href={'/books'} className="link">
        Books
      </Link>

      {token ? (
        <>
          <Link href={'/add-book'} className="link">
            Add book
          </Link>

          <Link href={'/edit-author'} className="link">
            Edit author
          </Link>

          <Link href={'/recs'} className="link">
            Recs
          </Link>
          <button onClick={logout}>logout</button>
        </>
      ) : (
        <Link href={'/login'} className="link">
          login
        </Link>
      )}
    </div>
  )
}
