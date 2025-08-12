import 'dotenv/config'
import { ApolloServer } from '@apollo/server'
import { startStandaloneServer } from '@apollo/server/standalone'
import schema from './graphql/schema/index.js'
import ConnectToMongo from './db/ConnectToMongo.js'
import jwt from 'jsonwebtoken'
import User from './db/schemas/user.js'

const server = new ApolloServer({
  schema,
})

ConnectToMongo().then(
  startStandaloneServer(server, {
    listen: { port: 4000 },
    context: async ({ req }) => {
      const auth = req.headers.authorization || null
      let currentUser = null

      if (auth && auth.startsWith('Bearer ')) {
        try {
          const decodedToken = jwt.verify(
            auth.substring(7),
            process.env.JWT_SECRET
          )
          currentUser = await User.findById(decodedToken.id)
        } catch (e) {
          console.log('Invalid token:', e.message)
        }
      }

      return { currentUser }
    },
  }).then(({ url }) => {
    console.log(`Server ready at ${url}`)
  })
)
