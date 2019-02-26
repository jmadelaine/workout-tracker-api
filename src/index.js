import 'dotenv/config'
import { log } from './logger'
import express from 'express'
import { ApolloServer } from 'apollo-server-express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import compression from 'compression'
import { requestIdMiddleware, authenticationMiddleware } from './middleware'

import typeDefs from './typeDefs'
import resolvers from './resolvers'

log.info('server waking...')
log.info('log environment here')

const formatError = err => {
    log.info(err.message)
    delete err.extensions
    return err
}

// TODO:
// as JS can be disabled on the client, we should implement an input validator
// on the server to validate emails, passwords, etc...

// TODO:
// Make sure all functions are async. This is a server!

const port = process.env.GRAPHQL_LISTEN_PORT

const app = express()
app.use(compression())
app.use(cors({ credentials: true, origin: `http://localhost:4000` }))
app.use(cookieParser())
app.use(requestIdMiddleware)
app.use(authenticationMiddleware)

// simulate latency in development
app.use(function(req, res, next) {
    setTimeout(next, 1000)
})

const server = new ApolloServer({
    typeDefs,
    resolvers,
    formatError,
    context: ctx => {
        return ctx
    },
})
server.applyMiddleware({ app, path: '/graphql', cors: false })

app.listen({ port }, () => {
    log.info(`server awake and listening at http://localhost:${port}`)
    console.log(`server awake and listening at http://localhost:${port}`)
})
