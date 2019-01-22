import { v1 as neo4j } from 'neo4j-driver'
import bcrypt from 'bcrypt-nodejs'
import jsonWebToken from 'jsonwebtoken'

import { createUser } from './models'
import QUERIES from './cypherQueries'

const neo4jDriver = neo4j.driver(
    process.env.NEO4J_URI || 'bolt://localhost:7687',
    neo4j.auth.basic(
        process.env.NEO4J_USERNAME || 'neo4j',
        process.env.NEO4J_PASSWORD || 'Oxford01'
    )
)

const resolvers = {
    Query: {
        async exercises(_, args) {
            const neo4jSession = neo4jDriver.session()
            const result = await neo4jSession.run(QUERIES.GET_EXERCISES, args)
            neo4jSession.close()
            return result.records.map(r => {
                return r.get(0).properties
            })
        },
    },
    Mutation: {
        async signUp(_, { email, username, password }) {
            const neo4jSession = neo4jDriver.session()
            const emailExistsResult = await neo4jSession.run(
                QUERIES.GET_USER_BY_EMAIL,
                { email }
            )
            const emailExistsResultRecords = emailExistsResult.records
            if (emailExistsResultRecords.length > 0) {
                neo4jSession.close()
                throw new Error('email in use')
            }
            const usernameExistsResult = await neo4jSession.run(
                QUERIES.GET_USER_BY_USERNAME,
                { username }
            )
            const usernameExistsResultRecords = usernameExistsResult.records
            if (usernameExistsResultRecords.length > 0) {
                neo4jSession.close()
                throw new Error('username in use')
            }

            const jwt = jsonWebToken.sign(
                { username, email },
                process.env.JWT_SECRET,
                { expiresIn: '1y' }
            )

            const user = createUser(email, username, bcrypt.hashSync(password))
            await neo4jSession.run(QUERIES.CREATE_USER, user)
            neo4jSession.close()

            return jwt
        },
        async logIn(_, { email, password }) {
            const neo4jSession = neo4jDriver.session()
            const emailExistsResult = await neo4jSession.run(
                QUERIES.GET_USER_BY_EMAIL,
                { email }
            )
            neo4jSession.close()
            const emailExistsResultRecords = emailExistsResult.records
            if (emailExistsResultRecords.length > 0) {
                const {
                    username,
                    passwordHash,
                } = emailExistsResultRecords[0].get(0).properties
                console.log(username)
                const isValidPassword = bcrypt.compareSync(
                    password,
                    passwordHash
                )
                if (isValidPassword) {
                    return jsonWebToken.sign(
                        { username, email },
                        process.env.JWT_SECRET,
                        { expiresIn: '1d' }
                    )
                }
            }
            throw new Error('the email or password you entered was incorrect')
        },

        async addWorkoutExercise(_, args) {
            const neo4jSession = neo4jDriver.session()
            await neo4jSession.run(QUERIES.CREATE_WORKOUT_EXERCISE, args)
            neo4jSession.close()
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
