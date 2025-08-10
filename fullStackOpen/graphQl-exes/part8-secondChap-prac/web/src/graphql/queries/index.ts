import { gql } from '@apollo/client'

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
        name
        id
        born
        bookCount
      }
    }
  `,

  booksByGenre: gql`
    query booksByGenre($genre: String!) {
      booksByGenre(genre: $genre) {
        name
        id
        rating
        author {
          name
        }
      }
    }
  `,

  getAllBooks: gql`
    query {
      allBooks {
        name
        id
        rating
        author {
          name
        }
        sales
        genres
      }
    }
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
        name
        rating
        sales
        id
        author {
          name
        }
        genres
      }
    }
  `,

  editAuthorBorn: gql`
    mutation editAuthor($name: String!, $setBornTo: Int!) {
      editAuthor(name: $name, setBornTo: $setBornTo) {
        name
        bookCount
        id
        born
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
