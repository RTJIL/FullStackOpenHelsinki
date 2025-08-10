'use client'

import styles from './bookPage.module.css'
import { useQuery } from '@apollo/client'
import queries from '@home/graphql/queries'
import BookForm from '../components/forms/bookForm/BookForm'
import Link from 'next/link'

export default function BooksPage() {
  const { data, loading, error } = useQuery(queries.getAllBooks)

  console.log('Req info: ', data)

  if (error) console.error(error)

  if (loading) return <div className="loading">Loading...</div>

  return (
    <div className={styles.container}>
      <BookForm />
      <Link href={'/'} className="link">
        Back
      </Link>
    </div>
  )
}
