import { persons } from '../db/db.js'
import { v4 as uuidv4 } from 'uuid';

export default {
  Query: {
    personCount: () => persons.length,
    allPersons: (root, args) => {
      if (!args.phone) {
        return persons
      }
      const byPhone = (person) =>
        args.phone === 'YES' ? person.phone : !person.phone
      return persons.filter(byPhone)
    },
    findPerson: (root, args) => persons.find((p) => p.name === args.name),
  },

  Person: {
    adress: (parent) => ({
      street: parent.street,
      city: parent.city,
    }),
  },

  Mutation: {
    addPerson: (parent, args) => {
      const person = { ...args, id: uuidv4() }
      persons.push(person)
      return person
    },

    editNumber: (root, args) => {
      const person = persons.find((p) => p.name === args.name)
      if (!person) {
        return null
      }

      const updatedPerson = { ...person, phone: args.phone }
      persons = persons.map((p) => (p.name === args.name ? updatedPerson : p))
      return updatedPerson
    },
  },
}
