import { logReq } from '../logger'
import { openSession, closeSession } from '../database/dbConnector'
import { getAllRecords, runQuery } from '../database/helpers'
import QUERIES from '../database/queries/exercise'
import { cleanString, createId } from '../helpers'

export const exercises = async (dbDriver, { nameSubstring }, { req }) => {
    const { userId } = req
    const s = openSession(dbDriver)
    let exercises
    if (Boolean(nameSubstring)) {
        const cleanNameSubstring = cleanString(nameSubstring)
        // TODO if nameSubstring is 0 length, throw error
        exercises = await getAllFields(
            s,
            QUERIES.GET_EXERCISES_BY_NAME_SUBSTRING,
            { userId, nameSubstring: cleanNameSubstring }
        )
    } else {
        exercises = await getAllRecords(s, QUERIES.GET_ALL_EXERCISES)
    }
    closeSession(s)
    return exercises
}

export const exercisesWithImplementedData = async (
    dbDriver,
    { nameSubstring },
    { req }
) => {
    const { userId } = req
    const s = openSession(dbDriver)
    const cleanNameSubstring = cleanString(nameSubstring)
    // TODO if nameSubstring is 0 length, throw error
    const exercises = await getAllRecords(
        s,
        QUERIES.GET_EXERCISES_WITH_IMPLEMENTED_DATA_BY_NAME_SUBSTRING,
        { userId, nameSubstring: cleanNameSubstring }
    )
    closeSession(s)
    return exercises
}

export const exercisesWithImplementedDataForUser = async (
    dbDriver,
    { req }
) => {
    const { userId } = req
    const s = openSession(dbDriver)
    const exercises = await getAllRecords(
        s,
        QUERIES.GET_EXERCISES_WITH_IMPLEMENTED_DATA_FOR_USER,
        { userId }
    )
    closeSession(s)
    return exercises
}

export const userExercises = async (dbDriver, { req }) => {
    const { userId } = req
    if (Boolean(userId)) {
        const s = openSession(dbDriver)
        const userExercises = await getAllRecords(
            s,
            QUERIES.GET_USER_EXERCISES,
            {
                userId,
            }
        )
        closeSession(s)
        return userExercises
    }
    return []
}

export const workoutExercises = async (dbDriver, { req }) => {
    const { reqId, userId } = req
    logReq(reqId, `getting workout exercises | userId: ${userId}`)

    return [
        {
            id: '9b6b0b64-68e5-4eef-a42d-797d9ad060f7',
            name: 'Front Squat',
            workSets: [
                {
                    reps: 5,
                    weight: 90,
                },
                {
                    reps: 5,
                    weight: 80,
                },
                {
                    reps: 5,
                    weight: 70,
                },
            ],
        },
        {
            id: '2aa838d6-7a80-4f77-9702-fb7e3e6daae3',
            name: 'Bench Press',
            workSets: [
                {
                    reps: 5,
                    weight: 90,
                },
                {
                    reps: 5,
                    weight: 80,
                },
                {
                    reps: 5,
                    weight: 70,
                },
            ],
        },
        {
            id: '68ec9576-546c-4aa4-b968-3aabee23cdcb',
            name: 'Pull-up',
            workSets: [
                {
                    reps: 5,
                    weight: 90,
                },
                {
                    reps: 5,
                    weight: 80,
                },
                {
                    reps: 5,
                    weight: 70,
                },
            ],
        },
    ]
}

export const createWorkoutExercise = async (
    dbDriver,
    { date, exerciseName, reps, weights },
    { req }
) => {
    const { reqId, userId } = req
    const s = openSession(dbDriver)

    logReq(
        reqId,
        `creating workout exercise | userId:'${userId}', exercise:'${exerciseName}'`
    )

    const cleanExerciseName = cleanString(exerciseName, true)
    if (cleanExerciseName.length < 1) {
        throw new Error(
            'exercise name is invalid - use only letters, spaces, and hyphens'
        )
    }

    const workoutExerciseId = createId()
    const repsAsStringArray = reps.map(String)
    await runQuery(s, QUERIES.CREATE_WORKOUT_EXERCISE, {
        userId,
        workoutExerciseId,
        date,
        exerciseName: cleanExerciseName,
        reps: repsAsStringArray,
        weights,
    })
    closeSession(s)

    logReq(reqId, 'workout exercise created successfully')

    return true
}
