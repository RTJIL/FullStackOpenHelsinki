'use client'

import type { Person as PersonType } from '@/types/definitions'
import Person from './Person'
import { useState } from 'react'
import { useQuery } from '@apollo/client'
import queries from '@/graphql/queries'

interface PersonsProps {
  persons: PersonType[]
}

export default function Persons({ persons }: PersonsProps) {
  const [nameToSearch, setNameToSearch] = useState<string | null>(null)
  const result = useQuery(queries.findPerson, {
    variables: { nameToSearch },
    skip: !nameToSearch,
  })

  if (nameToSearch && result.data) {
    return (
      <Person
        person={result.data.findPerson}
        onClose={() => setNameToSearch(null)}
      />
    )
  }

  return (
    <div>
      <h2>Persons</h2>
      {persons.map((p) => (
        <div key={p.name}>
          {p.name} {p.phone}
          <button onClick={() => setNameToSearch(p.name)}>show address</button>
        </div>
      ))}
    </div>
  )
}