'use client'

import { useState } from 'react'
import Notify from '../components/Notify'
import LoginForm from '../components/forms/loginForm/LoginForm'

export default function App() {
  const [token, setToken] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const notify = (message: string) => {
    setErrorMessage(message)
    setTimeout(() => {
      setErrorMessage(null)
    }, 10000)
  }

  return (
    <div>
      <Notify errorMessage={errorMessage} />
      <h2>Login</h2>
      <LoginForm setToken={setToken} setError={notify} />
    </div>
  )
}
