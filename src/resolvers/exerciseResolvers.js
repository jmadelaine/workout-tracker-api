import { openSession, closeSession } from '../database/dbConnector'
import { getAllRecords, runQuery } from '../database/helpers'
import QUERIES from '../database/queries/exercise'

export const exercises = async dbDriver => {
    const s = openSession(dbDriver)
    const exercises = await getAllRecords(s, QUERIES.GET_EXERCISES, {})
    closeSession(s)
    return exercises
}

export const createWorkoutExercise = async (dbDriver, name) => {
    const s = openSession(dbDriver)
    await runQuery(s, QUERIES.CREATE_WORKOUT_EXERCISE, { name })
    closeSession(s)
}
