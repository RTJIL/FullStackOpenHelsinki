import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { loadFilesSync } from '@graphql-tools/load-files'
import { mergeTypeDefs, mergeResolvers } from '@graphql-tools/merge'
import { makeExecutableSchema } from '@graphql-tools/schema'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const typesArray = loadFilesSync(join(__dirname, './**/*.typeDefs.graphql'))
const resolversArray = loadFilesSync(join(__dirname, './**/*.resolver.js'))

// console.log('Resolvers loaded:', resolversArray)

const typeDefs = mergeTypeDefs(typesArray)
const resolvers = mergeResolvers(resolversArray)

// console.log("Merged",resolvers)

export default makeExecutableSchema({
  typeDefs,
  resolvers,
})
