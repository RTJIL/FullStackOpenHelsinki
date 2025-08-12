import { gql } from '@apollo/client'

const PERSON_DETAILS = gql`
  fragment PersonDetails on Person {
    id
    name
    phone
    address {
      street
      city
    }
  }
`

export default {
  getAllPersons: gql`
    query {
      allPersons {
        ...PersonDetails
      }
    }
    ${PERSON_DETAILS}
  `,

  findPerson: gql`
    query findPersonByName($nameToSearch: String!) {
      findPerson(name: $nameToSearch) {
        name
        phone
        address {
          street
          city
        }
      }
    }
  `,

  createPerson: gql`
    mutation createPerson(
      $name: String!
      $street: String!
      $city: String!
      $phone: String
    ) {
      addPerson(name: $name, street: $street, city: $city, phone: $phone) {
        ...PersonDetails
      }
    }
    ${PERSON_DETAILS}
  `,

  editNumber: gql`
    mutation editNumber($name: String!, $phone: String!) {
      editNumber(name: $name, phone: $phone) {
        ...PersonDetails
      }
    }
  `,

  login: gql`
    mutation login($username: String!, $password: String!) {
      login(username: $username, password: $password) {
        value
      }
    }
  `,

  PERSON_ADDED: gql`
    subscription {
      personAdded {
        ...PersonDetails
      }
    }
    ${PERSON_DETAILS}
  `,
}