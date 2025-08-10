import { loadFilesSync } from '@graphql-tools/load-files'
import { mergeTypeDefs } from '@graphql-tools/merge'
import { makeExecutableSchema } from '@graphql-tools/schema'
import resolvers from '../resolvers/index.resolver.js'

const typesArray = loadFilesSync('./typeDefs/**/*.graphql')
const typeDefs = mergeTypeDefs(typesArray)

export default makeExecutableSchema({
  typeDefs,
  resolvers
});