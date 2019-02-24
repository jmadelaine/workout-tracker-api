import { dbDriver } from '../database/dbConnector'
import {
    isUserAuthenticated,
    signUp,
    signIn,
    sendForgotPasswordEmail,
    sendEmailVerificationEmail,
    isPasswordResetTokenValid,
    resetPassword,
    signOut,
} from './userResolvers'
import {
    exercises,
    createWorkoutExercise,
    workoutExercises,
    workoutExercisesByDate,
} from './exerciseResolvers'
import { AuthenticationError } from 'apollo-server-express'

const authRequired = async ctx => {
    if (!(await isUserAuthenticated(dbDriver, ctx))) {
        throw new AuthenticationError('user not authenticated')
    }
}

const resolvers = {
    Query: {
        async isUserAuthenticated(_, __, ctx) {
            return await isUserAuthenticated(dbDriver, ctx)
        },
        async isPasswordResetTokenValid(_, args, ctx) {
            return await isPasswordResetTokenValid(dbDriver, args, ctx)
        },
        async exercises(_, __, ctx) {
            await authRequired(ctx)
            return await exercises(dbDriver)
        },
        async workoutExercises(_, __, ctx) {
            await authRequired(ctx)
            return await workoutExercises(dbDriver, ctx)
        },
        async workoutExercisesByDate(_, args, ctx) {
            await authRequired(ctx)
            return await workoutExercisesByDate(dbDriver, args, ctx)
        },
    },
    Mutation: {
        async signUp(_, args, ctx) {
            return await signUp(dbDriver, args, ctx)
        },
        async signIn(_, args, ctx) {
            return await signIn(dbDriver, args, ctx)
        },
        async signOut(_, __, ctx) {
            return await signOut(ctx)
        },
        async resetPassword(_, args, ctx) {
            return await resetPassword(dbDriver, args, ctx)
        },
        async sendForgotPasswordEmail(_, args, ctx) {
            return await sendForgotPasswordEmail(dbDriver, args, ctx)
        },
        async sendEmailVerificationEmail(_, args, ctx) {
            return await sendEmailVerificationEmail(dbDriver, args, ctx)
        },
        async createWorkoutExercise(_, args, ctx) {
            await authRequired(ctx)
            return await createWorkoutExercise(dbDriver, args, ctx)
        },
    },
}

export default resolvers
