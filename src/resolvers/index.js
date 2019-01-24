import { dbDriver } from '../database/dbConnector'
import { signUp, logIn } from './userResolvers'
import { exercises, createWorkoutExercise } from './exerciseResolvers'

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
        async createWorkoutExercise(_, { name }) {
            return await createWorkoutExercise(dbDriver, name)
        },
    },
}

export default resolvers
