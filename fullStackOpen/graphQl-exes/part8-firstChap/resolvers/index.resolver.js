import { books, authors } from '../db/db.js'
import { v4 as uuidv4 } from 'uuid'

export default {
  Query: {
    authorCount: () => authors.length,
    bookCount: () => books.length,

    allBooks: (root, args) => {
      if (!args) return books

      const { author, genre } = args

      if (author)
        return books.filter((b) => {
          console.log('Checking book:', b)
          return b.author.name === author
        })

      if (genre)
        return books.filter((b) => {
          console.log('Checking book:', b)
          return b.genres.includes(genre.toLowerCase())
        })

      return books
    },
    allAuthors: () => authors,
  },

  Mutation: {
    addBook: (parent, args) => {
      let author = authors.find((a) => a.name === args.authorName)
      if (!author) {
        author = { name: args.authorName, id: uuidv4() } 
        authors.push(author)
      }

      const newBook = { ...args, author }
      books.push(newBook)
      return newBook
    },

    editAuthor: (parent, args) => {
      const author = authors.find((a) => a.name === args.name)
      if (!author) throw new Error("Author not found")

      const updatedAuthor = {...author, born: args.setBornTo}
      author.born = args.born
      return updatedAuthor
    }
  },
}
