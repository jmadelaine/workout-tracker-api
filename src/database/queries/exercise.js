const QUERIES = {
    GET_EXERCISES: 'MATCH (e:Exercise) RETURN e',
    GET_USER_EXERCISES:
        'WITH $username AS username MATCH (u:User)-[:HAS_EXERCISE]->(ue:UserExercise) where u.username = username RETURN ue',
    GET_FRIEND_USER_EXERCISES:
        'WITH $username AS username, $friendUsername AS friendUsername MATCH (u:User)-[:IS_FRIEND]-(f:User) WHERE u.username = username AND f.username = friendUsername WITH f MATCH (f)-[:HAS_EXERCISE]->(ue:UserExercise) RETURN ue',
    // Also creates new Exercise and new UserExercise if they don't exist
    CREATE_WORKOUT_EXERCISE:
        'WITH $userId AS uId, $date AS d, $exerciseName AS eN, $workSetsReps AS sR, $workSetsWeightsInKg AS sW MATCH (u:User) WHERE u.Id = uId MERGE (e:Exercise { name: eN }) WITH e, u, eN, d, sR, sW MERGE (e)<-[:REPRESENTS]-(ue:UserExercise { name: eN })<-[:HAS_EXERCISE]-(u) WITH ue, d, sR, sW CREATE (we:WorkoutExercise{ date: d, workSetsReps: sR, workSetsWeightsInKg: sW })-[:IMPLEMENTS]->(ue)',
}

export default QUERIES
