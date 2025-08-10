'use client'

import styles from './app.module.css'
import Link from 'next/link'
import { useApolloClient } from '@apollo/client'
import { useEffect, useState } from 'react'

export default function App() {
  const [token, setToken] = useState<string | null>(null)
  const client = useApolloClient()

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
        <Link href={'/login'} className="link">login</Link>
      )}
    </div>
  )
}
