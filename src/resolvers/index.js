import { dbDriver } from '../database/dbConnector'
import { userExists, signUp, logIn } from './userResolvers'
import { exercises, createWorkoutExercise } from './exerciseResolvers'

const isAuthenticated = async ({ userId }) => {
    if (userId != null) {
        const exists = await userExists(dbDriver, userId)
        if (exists) {
            return
        }
    }
    throw new Error('user not authenticated')
}

const resolvers = {
    Query: {
        async exercises(_, __, ctx) {
            await isAuthenticated(ctx)
            return await exercises(dbDriver)
        },
    },
    Mutation: {
        async signUp(_, args, ctx) {
            return await signUp(dbDriver, args, ctx)
        },
        async logIn(_, args, ctx) {
            return await logIn(dbDriver, args, ctx)
        },
        async createWorkoutExercise(_, args, ctx) {
            await isAuthenticated(ctx)
            return await createWorkoutExercise(dbDriver, args, ctx)
        },
    },
}

export default resolvers
