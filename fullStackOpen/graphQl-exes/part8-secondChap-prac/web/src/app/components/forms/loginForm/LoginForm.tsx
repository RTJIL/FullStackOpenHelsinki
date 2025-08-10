import styles from "./login.module.css"
import React, { useState, useEffect } from 'react'
import { useMutation } from '@apollo/client'
import queries from '@home/graphql/queries'
import { redirect, RedirectType } from 'next/navigation'

interface LoginFormProps {
    setError: (error: string) => void
    setToken: (token: string) => void
}

const LoginForm = ({ setError, setToken }: LoginFormProps) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')


  const [ login, result ] = useMutation(queries.login, {
    onError: (error) => {
      setError(error.graphQLErrors[0].message)
    }
  })


  useEffect(() => {
    if ( result.data ) {
      const token = result.data.login.value
      setToken(token)
      localStorage.setItem('phonenumbers-user-token', token)
    }
  }, [result.data])

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    login({ variables: { username, password } })

    redirect('/')
  }

  return (
    <div className={styles.container}>
      <form onSubmit={submit}>
        <div>
          username <input
            value={username}
            onChange={({ target }) => setUsername(target.value)}
          />
        </div>
        <div>
          password <input
            type='password'
            value={password}
            onChange={({ target }) => setPassword(target.value)}
          />
        </div>
        <button type='submit' className={styles.button}>login</button>
      </form>
    </div>
  )
}

export default LoginForm