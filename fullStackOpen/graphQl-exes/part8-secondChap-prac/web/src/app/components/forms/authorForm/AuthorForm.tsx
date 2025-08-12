import { useMutation, useQuery } from '@apollo/client'
import React, { useEffect, useState } from 'react'
import queries from '@home/graphql/queries'
import { Author } from '@home/app/lib/defs'
import { updateCache } from '../../App'

interface AuthorFormProps {
  authors: Author[]
}

export default function AuthorForm() {
  const { data, loading, error } = useQuery(queries.getAllPersons)

  const authors = data?.allAuthors || []

  const [name, setName] = useState('')
  const [date, setDate] = useState('')

  console.log('auhtors', authors)

  useEffect(() => {
    if (authors.length > 0 && !name) {
      setName(authors[0].name)
    }
  }, [authors, name])

  const [editBorn] = useMutation(queries.editAuthorBorn, {
    refetchQueries: [{ query: queries.getAllPersons }],
    onError: (err) => {
      const messages = err.graphQLErrors.map((e) => e.message).join('\n')
      console.error(messages)
    },
    update: (cache, response) => {
      updateCache(cache, { query: queries.getAllBooks }, response.data.addBook)
    },

    /* update: (cache, response) => {
      cache.updateQuery({ query: queries.getAllPersons }, ({ allAuthors }) => {
        if (!response.data) return { allAuthors } // safety check

        const editedAuthor = response.data.editAuthor

        return {
          allAuthors: allAuthors.map((author: Author) =>
            author.id === editedAuthor.id ? editedAuthor : author
          ),
        }
      })
    }, */
  })

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    console.log('Name: ', name)

    editBorn({
      variables: { name, setBornTo: date === '' ? 0 : Number(date) },
    })
    console.log('edit author...')

    setName('')
    setDate('')
  }

  return (
    <div className="color-white">
      <form onSubmit={submit}>
        <div>
          name
          <select onChange={(e) => setName(e.target.value)}>
            {authors.map((a: Author) => (
              <option value={a.name} key={a.id}>
                {a.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          born
          <input
            value={date}
            onChange={({ target }) => setDate(target.value)}
          />
        </div>
        <button type="submit">update author</button>
      </form>
    </div>
  )
}
