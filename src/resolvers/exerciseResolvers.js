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

export const createWorkoutExercise = async (
    dbDriver,
    { date, exerciseName, workSetsReps, workSetsWeightsInKg },
    { req }
) => {
    const { reqId, userId } = req
    const s = openSession(dbDriver)

    logReq(
        reqId,
        `creating workout exercise | userId:'${userId}', exercise:'${exerciseName}'`
    )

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

export const workoutExercisesByDate = async (dbDriver, { date }, { req }) => {
    const { reqId, userId } = req
    logReq(
        reqId,
        `getting workout exercises | userId: ${userId}, date: ${date}`
    )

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
