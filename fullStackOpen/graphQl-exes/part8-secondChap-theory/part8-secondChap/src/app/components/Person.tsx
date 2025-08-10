import type { Person } from "@/types/definitions"

interface PersonProps {
    person: Person
    onClose: () => void
}

export default function Person({ person, onClose }: PersonProps) {
  return (
    <div>
      <h2>{person.name}</h2>
      <div>
        {person.address.street} {person.address.city}
      </div>
      <div>{person.phone}</div>
      <button onClick={onClose}>close</button>
    </div>
  )
}
