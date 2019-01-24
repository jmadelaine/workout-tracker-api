const QUERIES = {
    GET_EXERCISES: 'MATCH (e:Exercise) RETURN e',
    GET_USER_EXERCISES:
        'WITH $username AS username MATCH (u:User)-[:HAS_EXERCISE]->(ue:UserExercise) where u.username = username RETURN ue',
    GET_FRIEND_USER_EXERCISES:
        'WITH $username AS username, $friendUsername AS friendUsername MATCH (u:User)-[:IS_FRIEND]-(f:User) WHERE u.username = username AND f.username = friendUsername WITH f MATCH (f)-[:HAS_EXERCISE]->(ue:UserExercise) RETURN ue',
    // Also creates new Exercise and new UserExercise if they don't exist
    CREATE_WORKOUT_EXERCISE:
        'WITH $userId AS userId, $exerciseName AS exerciseName, $date AS date, $workSetsReps AS workSetsReps, $workSetsWeightsInKg AS workSetsWeightsInKg MATCH (u:User) WHERE u.Id = userId MERGE (e:Exercise { name: exerciseName }) WITH e, u, exerciseName, date, workSetsReps, workSetsWeightsInKg MERGE (e)<-[:REPRESENTS]-(ue:UserExercise { name: exerciseName })<-[:HAS_EXERCISE]-(u) WITH ue, date, workSetsReps, workSetsWeightsInKg CREATE (we:WorkoutExercise{ date: date, workSetsReps: workSetsReps, workSetsWeightsInKg: workSetsWeightsInKg })-[:IMPLEMENTS]->(ue)',
}

export default QUERIES
