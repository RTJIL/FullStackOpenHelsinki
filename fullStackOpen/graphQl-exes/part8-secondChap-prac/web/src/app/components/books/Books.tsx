import React, { useEffect, useState } from 'react'
import styles from './books.module.css'
import { Book } from '@home/app/lib/defs'
import queries from '@home/graphql/queries'
import { useLazyQuery, useQuery } from '@apollo/client'

interface BooksParams {
  books: Book[]
  setBooks: (books: Book[]) => void
  originalBooks: Book[]
  isRecs: boolean
}

export default function Books({
  books,
  setBooks,
  originalBooks,
  isRecs = false,
}: BooksParams) {

  const [genreToSearch, setGenreToSearch] = useState('')


  /* const [fetchBooksByGenre, { data, loading, error }] = useLazyQuery(
    queries.booksByGenre
  ) */

  const { data, loading, error } = useQuery(queries.booksByGenre, {
    variables: { genre: genreToSearch }, 
    skip: !genreToSearch
  })

  const uniqueGenres = React.useMemo(() => {
    const genres = originalBooks.flatMap((b) => b.genres)
    return [...new Set(genres)]
  }, [originalBooks])

  useEffect(() => {
    if (data?.booksByGenre) {
      setBooks(data.booksByGenre)
    }
  }, [data])

  const handleSort = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    const genre = e.currentTarget.value

    setGenreToSearch(genre)

    /* const filteredBooks = originalBooks.filter((book) =>
      book.genres.includes(genre)
    ) */

    // console.log('filtered: ', filteredBooks)

    // setBooks(filteredBooks)

    // fetchBooksByGenre({ variables: { genre } })
  }

  return (
    <div className={styles.container}>
      <h2>books</h2>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}

      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>rating</th>
          </tr>
          {books.map((b) => (
            <tr key={b.id || b.name}>
              <td>{b.name}</td>
              <td>{b.author?.name || 'No name'}</td>
              <td>{b.rating}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {!isRecs &&
        uniqueGenres.map((g) => (
          <button key={g} value={g} onClick={handleSort}>
            {g}
          </button>
        ))}
    </div>
  )
}
