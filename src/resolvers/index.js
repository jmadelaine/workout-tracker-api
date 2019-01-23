import { signUp, logIn } from './userResolvers'
import { exercises } from './exerciseResolvers'
import dbDriver from '../database/dbDriver'

const resolvers = {
    Query: {
        async exercises(_, args) {
            return await exercises(dbDriver)
        },
    },
    Mutation: {
        async signUp(_, { email, username, password }) {
            return await signUp(dbDriver, email, username, password)
        },
        async logIn(_, { email, password }) {
            return await logIn(dbDriver, email, password)
        },
        // async addWorkoutExercise(_, args) {
        //     const neo4jSession = dbDriver.session()
        //     await neo4jSession.run(QUERIES.CREATE_WORKOUT_EXERCISE, args)
        //     neo4jSession.close()
        // },
    },
}

export default resolvers
