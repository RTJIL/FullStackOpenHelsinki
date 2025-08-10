'use client'

import styles from './bookPage.module.css'
import { useQuery } from '@apollo/client'
import queries from '@home/graphql/queries'
import Books from '../components/books/Books'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Book } from '../lib/defs'

export default function BooksPage() {
  const { data, loading, error } = useQuery(queries.getAllBooks)
  const [books, setBooks] = useState<Book[]>([])

  useEffect(() => {
    if (data?.allBooks) {
      setBooks(data.allBooks)
    }
  }, [data])
  if (error) console.error(error)
  if (loading) return <div className="loading">Loading...</div>

  return (
    <div className={styles.container}>
      <Books books={books} setBooks={setBooks} originalBooks={data.allBooks} isRecs={false}/>
      <Link href={'/'} className="link">
        Back
      </Link>
    </div>
  )
}
