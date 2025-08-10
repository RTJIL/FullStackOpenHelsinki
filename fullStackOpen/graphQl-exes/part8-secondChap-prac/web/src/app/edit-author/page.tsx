'use client'

import { useQuery } from '@apollo/client'
import queries from '@home/graphql/queries'
import AuthorForm from '../components/forms/authorForm/AuthorForm'
import Link from 'next/link'

export default function AuthorsPage() {
  const { data, loading, error } = useQuery(queries.getAllPersons)

  console.log(data)

  if (error) console.error(error)

  if (loading) return <div className="loading">Loading...</div>

  return (
    <div className="flex-container">
      <AuthorForm authors={data.allAuthors}/>
      <Link href={'/'} className="link">
        Back
      </Link>
    </div>
  )
}
