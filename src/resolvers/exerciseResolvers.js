import { openSession, closeSession } from '../database/dbConnector'
import { getAllRecords, runQuery } from '../database/helpers'
import QUERIES from '../database/queries/exercise'

export const exercises = async (dbDriver, reqId) => {
    const s = openSession(dbDriver)
    const exercises = await getAllRecords(s, QUERIES.GET_EXERCISES, {})
    closeSession(s)
    return exercises
}

export const createWorkoutExercise = async (
    dbDriver,
    reqId,
    date,
    exerciseName,
    workSetsReps,
    workSetsWeightsInKg
) => {
    const s = openSession(dbDriver)

    // get user object from context
    // if does not exist, throw error
    // get user id from user
    // if does not exist throw error

    const userId = ''

    await runQuery(s, QUERIES.CREATE_WORKOUT_EXERCISE, {
        userId,
        date,
        exerciseName,
        workSetsReps,
        workSetsWeightsInKg,
    })
    closeSession(s)
}
