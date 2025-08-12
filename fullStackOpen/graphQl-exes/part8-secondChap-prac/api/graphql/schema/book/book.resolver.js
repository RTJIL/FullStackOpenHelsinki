// import { books, authors } from '../../../db/db.js'
// import { v4 as uuidv4 } from 'uuid'
import Book from '../../../db/schemas/book.js'
import Author from '../../../db/schemas/author.js'
import { GraphQLError } from 'graphql'
import { pubsub } from '../sub/sub.resolver.js'

export default {
  Query: {
    bookCount: async () => Book.countDocuments({}),

    booksByGenre: async (root, args) => {
      const { genre } = args

      if (!genre) console.error('No genre provided when finding books by genre')

      const books = await Book.find({ genres: genre }).populate('author')
      console.log(books)
      return books
    },

    allBooks: async (root, args) => {
      const { author, genre } = args

      let filter = {}

      if (author) {
        const authorDoc = await Author.findOne({ name: author })
        if (!authorDoc) return []
        filter.author = authorDoc._id
      }

      /* return books.filter((b) => {
          console.log('Checking book:', b)
          return b.author.name === author
        }) */

      if (genre) {
        filter.genres = { $in: [genre.toLowerCase()] }
      }

      /* if (genre)
        return books.filter((b) => {
          console.log('Checking book:', b)
          return b.genres.includes(genre.toLowerCase())
        }) */

      const books = await Book.find(filter).populate('author')

      // console.log(books)

      return books
    },
  },

  Mutation: {
    addBook: async (parent, args, { currentUser }) => {
      if (!currentUser) {
        throw new GraphQLError('not authenticated', {
          extensions: {
            code: 'BAD_USER_INPUT',
          },
        })
      }

      let author = await Author.findOne({ name: args.author })
      if (!author) {
        author = new Author({ name: args.author })
        try {
          await author.save()
        } catch (err) {
          throw new GraphQLError('Saving author failed', {
            extensions: {
              code: 'BAD_USER_INPUT',
              invalidArgs: args.author,
              err,
            },
          })
        }
      }

      const newBook = new Book({ ...args, author: author.id })
      try {
        await newBook.save()
        await newBook.populate('author')
      } catch (err) {
        throw new GraphQLError('Saving book failed', {
          extensions: {
            code: 'BAD_USER_INPUT',
            invalidArgs: args.name,
            err,
          },
        })
      }

      pubsub.publish('BOOK_ADDED', { bookAdded: newBook })

      return newBook

      /* let author = authors.find((a) => a.name === args.author)
      if (!author) {
        author = { name: args.author, id: uuidv4() }
        authors.push(author)
      }

      const newBook = { ...args, id: uuidv4(), author }
      books.push(newBook)
      return newBook */
    },
  },
}
