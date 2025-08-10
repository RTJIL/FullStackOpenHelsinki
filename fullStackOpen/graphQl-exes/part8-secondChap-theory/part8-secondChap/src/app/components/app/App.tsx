'use client'

import styles from './app.module.css'
import queries from '@/graphql/queries'
import { useQuery, useApolloClient } from '@apollo/client'
import { useState } from 'react'
import Persons from '../Persons'
import PersonForm from '../PersonForm'
import PhoneForm from '../PhoneForm'
import Notify from '../Notify'
import LoginForm from '../Login'

export default function App() {
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const result = useQuery(queries.getAllPersons /* { pollInterval: 2000 } */)
  const client = useApolloClient()

  console.log('Result', result.data)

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
