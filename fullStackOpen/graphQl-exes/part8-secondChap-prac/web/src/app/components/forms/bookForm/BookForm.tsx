import { useMutation, useQuery } from '@apollo/client'
import styles from './book.module.css'
import React, { useState } from 'react'
import queries from '@home/graphql/queries'
import { Book } from '@home/app/lib/defs'
import { updateCache } from '../../App'

interface AllBooksData {
  allBooks: Book[] 
}

interface BooksByGenreData {
  booksByGenre: Book[]
}

export default function BookForm() {
  const [name, setName] = useState('')
  const [author, setAuthor] = useState('')
  const [rating, setRating] = useState('')
  const [genre, setGenre] = useState('')
  const [genres, setGenres] = useState<string[]>([])

  /* const { data: userData, loading: userLoading } = useQuery(
    queries.getCurrentUser
  ) */
  //  const favGenre = userData?.me?.favoriteGenre

  const [addBook] = useMutation(queries.addBook, {
    onError: (err) => {
      const messages = err.graphQLErrors.map((e) => e.message).join('\n')
      console.error(messages)
    },

    update: (cache, response) => {
      console.log(response)
      updateCache(cache, { query: queries.getAllBooks }, response.data.addBook)
    }
    
    /* refetchQueries: [
      { query: queries.getAllBooks },
      ...genres.map((genre) => ({
        query: queries.booksByGenre,
        variables: { genre },
      })),
    ], */

    // update(cache, { data: { addBook } }) {
    /* if (addBook && addBook.genres) {
        addBook.genres.forEach((genre: string) => {
          const existingBooksByGenre = cache.readQuery<BooksByGenreData>({
            //Comedy
            query: queries.booksByGenre,
            variables: { genre },
          })

          if (existingBooksByGenre) {
            cache.writeQuery({
              query: queries.booksByGenre,
              variables: { genre },
              data: {
                booksByGenre: [
                  ...existingBooksByGenre.booksByGenre.filter(
                    (b) => b.id !== addBook.id
                  ),
                  addBook,
                ],
              },
            })
          }
        })
      } */

    // console.log('Filters: ', existingFilters)
    /* console.log('Added book meta: ', addBook)

      const existingBooks = cache.readQuery<AllBooksData>({
        query: queries.getAllBooks,
      })
      if (existingBooks) {
        cache.writeQuery({
          query: queries.getAllBooks,
          data: {
            allBooks: [...existingBooks.allBooks, addBook],
          },
        })
      } */
    // },
  })

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    console.log('add book...')
    await addBook({
      variables: {
        name,
        author,
        rating: rating === '' ? null : Number(rating),
        sales: 0,
        genres,
      },
    })

    setName('')
    setRating('')
    setAuthor('')
    setGenres([])
    setGenre('')
  }

  const addGenre = () => {
    setGenres(genres.concat(genre))
    setGenre('')
  }

  return (
    <div className={styles.container}>
      <form onSubmit={submit}>
        <div>
          title
          <input
            value={name}
            onChange={({ target }) => setName(target.value)}
          />
        </div>
        <div>
          author
          <input
            value={author}
            onChange={({ target }) => setAuthor(target.value)}
          />
        </div>
        <div>
          rating
          <input
            type="number"
            value={rating}
            onChange={({ target }) => setRating(target.value)}
          />
        </div>
        <div>
          <input
            value={genre}
            onChange={({ target }) => setGenre(target.value)}
          />
          <button onClick={addGenre} type="button">
            add genre
          </button>
        </div>
        <div>genres: {genres.join(' ')}</div>
        <button type="submit">create book</button>
      </form>
    </div>
  )
}
