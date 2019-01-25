import { dbDriver } from '../database/dbConnector'
import { userExists, signUp, logIn } from './userResolvers'
import { exercises, createWorkoutExercise } from './exerciseResolvers'

const authenticateUser = async userId => {
    if (userId == null) {
        throw new Error('User not authenticated')
    }

    const exists = await userExists(dbDriver, userId)

    if (!exists) {
        throw new Error('User not authenticated')
    }
}

const resolvers = {
    Query: {
        async exercises(_, args, { reqId, userId }) {
            await authenticateUser(userId)
            return await exercises(dbDriver, reqId, userId)
        },
    },
    Mutation: {
        async signUp(_, { email, username, password }, { reqId }) {
            return await signUp(dbDriver, reqId, email, username, password)
        },
        async logIn(_, { email, password }, { reqId }) {
            return await logIn(dbDriver, reqId, email, password)
        },
        async createWorkoutExercise(
            _,
            { date, exerciseName, workSetsReps, workSetsWeightsInKg },
            { reqId, userId }
        ) {
            await authenticateUser(userId)
            return await createWorkoutExercise(
                dbDriver,
                reqId,
                userId,
                date,
                exerciseName,
                workSetsReps,
                workSetsWeightsInKg
            )
        },
    },
}

export default resolvers
