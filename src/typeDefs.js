import fs from 'fs'
import path from 'path'

const typeDefs = fs
    .readFileSync(
        process.env.GRAPHQL_TYPE_DEFS ||
            path.join(__dirname, 'typeDefs.graphql')
    )
    .toString('utf-8')

export default typeDefs
