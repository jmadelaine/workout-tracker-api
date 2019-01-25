import 'dotenv/config'
import { log } from './logger'
import { makeExecutableSchema } from 'graphql-tools'
import { ApolloServer } from 'apollo-server'

import typeDefs from './typeDefs'
import resolvers from './resolvers'
import { getUserIdFromAuthHeader } from './auth'
import { createId } from './helpers'

log.info('server waking...')

const schema = makeExecutableSchema({ typeDefs, resolvers })

const createRequestId = () => {
    return {
        reqId: createId(),
    }
}

const server = new ApolloServer({
    context: ({ req }) => {
        return {
            ...createRequestId(),
            ...getUserIdFromAuthHeader(req.headers.authorization),
        }
    },
    formatError: error => {
        log.error(error)
        return new Error('Internal server error')
        // What should we do with this error
    },
    schema: schema,
})

server.listen(process.env.GRAPHQL_LISTEN_PORT, '0.0.0.0').then(({ url }) => {
    log.info(`server awake and listening at ${url}`)
})
