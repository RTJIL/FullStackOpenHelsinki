// author/author.resolverc.js
import Author from '../../../db/schemas/author.js'
import Book from '../../../db/schemas/book.js'
import { GraphQLError } from 'graphql'

export default {
  Author: {
    name: (parent) => parent.name || 'No name',

    bookCount: async (parent, args) => {
      const author = await Author.findOne({ name: parent.name })
      if (!author) return []
      const books = await Book.find({ author: author.id })

      return books.length
    },
    // books.filter((b) => b.author.name === parent.name).length,
  },

  Query: {
    authorCount: async () => Author.countDocuments({}),
    allAuthors: async () => Author.find({}),
  },

  Mutation: {
    editAuthor: async (parent, args, { currentUser }) => {
      if (!currentUser) {
        throw new GraphQLError('not authenticated', {
          extensions: {
            code: 'BAD_USER_INPUT',
          },
        })
      }

      const author = await Author.findOne({ name: args.name })

      console.log('Found author: ', author)

      if (!author)
        throw new GraphQLError('Author not found', {
          extensions: {
            code: 'BAD_USER_INPUT',
            invalidArgs: args.name,
          },
        })

      author.born = args.setBornTo
      try {
        await author.save()
      } catch (error) {
        throw new GraphQLError('Saving author failed', {
          extensions: {
            code: 'BAD_USER_INPUT',
            invalidArgs: args.name,
          },
        })
      }
      return author
      /* const author = authors.find((a) => a.name === args.name)

      const updatedAuthor = { ...author, born: args.setBornTo }
      author.born = args.born
      return updatedAuthor */
    },
  },
}
