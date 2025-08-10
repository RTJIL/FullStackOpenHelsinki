import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

import { loadFilesSync } from '@graphql-tools/load-files'
import { mergeTypeDefs } from '@graphql-tools/merge'
import { makeExecutableSchema } from '@graphql-tools/schema'
import resolvers from '../resolvers/index.resolver.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const typesArray = loadFilesSync(join(__dirname, '../typeDefs/**/*.graphql'))
const typeDefs = mergeTypeDefs(typesArray)

export default makeExecutableSchema({
  typeDefs,
  resolvers,
})
