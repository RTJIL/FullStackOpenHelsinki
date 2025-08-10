import User from '../../../db/schemas/user.js'
import { GraphQLError } from 'graphql'
import jwt from 'jsonwebtoken'

export default {
  Query: {
    me: async (root, args, context) => context.currentUser,
  },

  Mutation: {
    createUser: async (parent, args) => {
      const { username, favoriteGenre } = args

      if (!username) throw new GraphQLError('Provide username')

      const user = new User({ username, favoriteGenre })

      return user.save().catch((err) => {
        throw new GraphQLError('Creating user failed', {
          extensions: {
            code: 'BAD_USER_INPUT',
            invalidArgs: username,
            err,
          },
        })
      })
    },

    login: async (root, args) => {
      const { username, password } = args

      if (!username) throw new GraphQLError('Provide username')

      const user = await User.findOne({ username })

      if (!user || password !== 'pass') {
        throw new GraphQLError('wrong credentials', {
          extensions: {
            code: 'BAD_USER_INPUT',
          },
        })
      }

      const userPayLoad = {
        username,
        id: user.id,
      }

      return { value: jwt.sign(userPayLoad, process.env.JWT_SECRET) }
    },
  },
}
