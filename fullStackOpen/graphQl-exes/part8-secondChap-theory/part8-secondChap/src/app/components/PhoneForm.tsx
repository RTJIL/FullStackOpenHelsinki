import React, { useEffect, useState } from 'react'
import { useMutation } from '@apollo/client'

import queries from '@/graphql/queries'

interface PhoneFormParams {
  setError: (message: string) => void
}

export default function PhoneForm({ setError }: PhoneFormParams) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')

  const [changeNumber, result] = useMutation(queries.editNumber)

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    changeNumber({ variables: { name, phone } })

    setName('')
    setPhone('')
  }

  useEffect(() => {
    if (result.data && result.data.editNumber === null) {
      setError('person not found')
    }
  }, [result.data])

  return (
    <div>
      <h2>change number</h2>

      <form onSubmit={submit}>
        <div>
          name{' '}
          <input
            value={name}
            onChange={({ target }) => setName(target.value)}
          />
        </div>
        <div>
          phone{' '}
          <input
            value={phone}
            onChange={({ target }) => setPhone(target.value)}
          />
        </div>
        <button type="submit">change number</button>
      </form>
    </div>
  )
}
