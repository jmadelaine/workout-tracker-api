import { v1 as neo4j } from 'neo4j-driver'
import bcrypt from 'bcrypt-nodejs'

import { createUserModel } from './models'
import QUERIES from './cypherQueries'

let neo4jDriver = neo4j.driver(
    process.env.NEO4J_URI || 'bolt://localhost:7687',
    neo4j.auth.basic(
        process.env.NEO4J_USERNAME || 'neo4j',
        process.env.NEO4J_PASSWORD || 'Oxford01'
    )
)

const getObjectFromResult = result => {
    // confirm we need to do all of this
    if (!result) {
        return null
    }
    if (!result.records) {
        return null
    }
    if (!result.records[0]) {
        return null
    }
    console.log(result.records[0])
    return result.records[0]
}

const resolvers = {
    Query: {
        async exercises(_, args) {
            const neo4jSession = neo4jDriver.session()
            const result = await neo4jSession.run(QUERIES.GET_EXERCISES, args)
            return result.records.map(r => {
                return r.get(0).properties
            })
        },
    },
    Mutation: {
        async createUser(_, args) {
            const neo4jSession = neo4jDriver.session()
            const userExistsWithEmailResult = await neo4jSession.run(
                QUERIES.GET_USER_BY_EMAIL,
                args
            )
            const userExistsWithEmailResultRecords =
                userExistsWithEmailResult.records
            if (userExistsWithEmailResultRecords.length > 0) {
                throw new Error('user already exists with email')
            }
            const userExistsWithUsernameResult = await neo4jSession.run(
                QUERIES.GET_USER_BY_USERNAME,
                args
            )
            const userExistsWithUsernameResultRecords =
                userExistsWithUsernameResult.records
            if (userExistsWithUsernameResultRecords.length > 0) {
                throw new Error('user already exists with username')
            }
            const user = createUserModel(
                args.email,
                args.username,
                bcrypt.hashSync(args.password)
            )
            await neo4jSession.run(QUERIES.CREATE_USER, user)
            console.log('user created')
        },
        async addWorkoutExercise(_, args) {
            const neo4jSession = neo4jDriver.session()
            await neo4jSession.run(QUERIES.CREATE_WORKOUT_EXERCISE, args)
        },
    },
    // Movie: {
    //     // the similar field in the Movie type is an array of similar Movies
    //     similar(movie) {
    //         // we define similarity to be movies with overlapping genres, we could use a more complex
    //         // Cypher query here to use collaborative filtering based on user ratings, see Recommendations
    //         // Neo4j Sandbox for more complex examples
    //         let session = driver.session(),
    //             params = { movieId: movie.movieId },
    //             query = `
    //         MATCH (m:Movie) WHERE m.movieId = $movieId
    //         MATCH (m)-[:IN_GENRE]->(g:Genre)<-[:IN_GENRE]-(movie:Movie)
    //         WITH movie, COUNT(*) AS score
    //         RETURN movie ORDER BY score DESC LIMIT 3
    //       `
    //         return session.run(query, params).then(result => {
    //             return result.records.map(record => {
    //                 return record.get('movie').properties
    //             })
    //         })
    //     },
    //     genres(movie) {
    //         // Movie genres are represented as relationships in Neo4j so we need to query the database
    //         // to resolve genres
    //         let session = driver.session(),
    //             params = { movieId: movie.movieId },
    //             query = `
    //         MATCH (m:Movie)-[:IN_GENRE]->(g:Genre)
    //         WHERE m.movieId = $movieId
    //         RETURN g.name AS genre;
    //       `
    //         return session.run(query, params).then(result => {
    //             return result.records.map(record => {
    //                 return record.get('genre')
    //             })
    //         })
    //     },
    // },
}

export default resolvers
