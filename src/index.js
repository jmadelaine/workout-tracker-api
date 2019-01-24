import { makeExecutableSchema } from 'graphql-tools'
import { ApolloServer } from 'apollo-server'
import dotenv from 'dotenv'

import typeDefs from './typeDefs'
import resolvers from './resolvers'

dotenv.config()
const schema = makeExecutableSchema({ typeDefs, resolvers })

// TODO auth middleware

// const auth = jwt({
//     secret: process.env.JWT_SECRET,
//     credentialsRequired: false
//   })

const server = new ApolloServer({
    context: {},
    schema: schema,
})

server.listen(process.env.GRAPHQL_LISTEN_PORT, '0.0.0.0').then(({ url }) => {
    console.log(`GraphQL API ready at ${url}`)
})
