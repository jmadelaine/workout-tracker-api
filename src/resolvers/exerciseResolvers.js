import { logReq } from '../logger'
import { openSession, closeSession } from '../database/dbConnector'
import { getAllRecords, runQuery } from '../database/helpers'
import QUERIES from '../database/queries/exercise'

export const exercises = async (dbDriver, { reqId }) => {
    const s = openSession(dbDriver)
    const exercises = await getAllRecords(s, QUERIES.GET_EXERCISES, {})
    closeSession(s)
    return exercises
}

export const createWorkoutExercise = async (dbDriver, { date, exerciseName, workSetsReps, workSetsWeightsInKg }, { reqId, userId }) => {
    const s = openSession(dbDriver)

    logReq(reqId, `creating workout exercise | userId:'${userId}', exercise:'${exerciseName}'`)

    await runQuery(s, QUERIES.CREATE_WORKOUT_EXERCISE, {
        userId,
        date,
        exerciseName,
        workSetsReps,
        workSetsWeightsInKg,
    })
    closeSession(s)

    logReq(reqId, 'workout exercise created successfully')
}
