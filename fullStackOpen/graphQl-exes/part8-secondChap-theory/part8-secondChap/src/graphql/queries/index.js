import { gql } from '@apollo/client'

export default {
  getAllPersons: gql`
    query {
      allPersons {
        name
        phone
        address {
          street
          city
        }
        id
      }
    }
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
        name
        phone
        id
        address {
          street
          city
        }
      }
    }
  `,

  editNumber: gql`
    mutation editNumber($name: String!, $phone: String!) {
      editNumber(name: $name, phone: $phone) {
        name
        phone
        id
        address {
          street
          city
        }
        id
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
}
