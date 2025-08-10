'use client'

import styles from './bookPage.module.css'
import { useQuery } from '@apollo/client'
import queries from '@home/graphql/queries'
import Books from '../components/books/Books'
import Link from 'next/link'

export default function RecsPage() {
  const { data: userData, loading: userLoading } = useQuery(
    queries.getCurrentUser
  )
  const favGenre = userData?.me?.favoriteGenre

  console.log(favGenre)

  const {
    data: booksData,
    loading: booksLoading,
    error,
  } = useQuery(queries.booksByGenre, {
    variables: { genre: favGenre },
    skip: !favGenre,
  })

  if (error) console.error(error)
  if (userLoading || booksLoading)
    return <div className="loading">Loading...</div>

  return (
    <div className={styles.container}>
      <Books
        books={booksData?.booksByGenre || []}
        setBooks={() => {}}
        originalBooks={booksData?.booksByGenre || []}
        isRecs={true}
      />
      <Link href="/" className="link">
        Back
      </Link>
    </div>
  )
}
