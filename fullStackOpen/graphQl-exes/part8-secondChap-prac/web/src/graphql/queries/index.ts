import { gql } from '@apollo/client'

const BOOK_DETAILS = gql`
  fragment BookDetails on Book {
    name
    rating
    sales
    id
    author {
      name
    }
    genres
  }
`

const PERSON_DETAILS = gql`
  fragment PersonDetails on Person {
    name
    id
    born
    bookCount
  }
`

export default {
  getCurrentUser: gql`
    query {
      me {
        username
        favoriteGenre
      }
    }
  `,

  getAllPersons: gql`
    query {
      allAuthors {
        ...PersonDetails
      }
    }
    ${PERSON_DETAILS}
  `,

  booksByGenre: gql`
    query booksByGenre($genre: String!) {
      booksByGenre(genre: $genre) {
        ...BookDetails
      }
    }
    ${BOOK_DETAILS}
  `,

  getAllBooks: gql`
    query {
      allBooks {
        ...BookDetails
      }
    }
    ${BOOK_DETAILS}
  `,

  addBook: gql`
    mutation addBook(
      $name: String!
      $rating: Float
      $sales: Int
      $author: String!
      $genres: [String!]!
    ) {
      addBook(
        name: $name
        rating: $rating
        sales: $sales
        author: $author
        genres: $genres
      ) {
        ...BookDetails
      }
    }
    ${BOOK_DETAILS}
  `,

  editAuthorBorn: gql`
    mutation editAuthor($name: String!, $setBornTo: Int!) {
      editAuthor(name: $name, setBornTo: $setBornTo) {
        ...PersonDetails
      }
    }
    ${PERSON_DETAILS}
  `,

  login: gql`
    mutation login($username: String!, $password: String!) {
      login(username: $username, password: $password) {
        value
      }
    }
  `,

  BOOK_ADDED: gql`
    subscription {
      bookAdded {
        ...BookDetails
      }
    }
    ${BOOK_DETAILS}
  `,
}
