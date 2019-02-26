const QUERIES = {
    GET_ALL_EXERCISES: 'MATCH (e:Exercise) RETURN e',
    GET_USER_EXERCISES:
        'WITH $userId AS uId MATCH (u:User) WHERE u.id = uId WITH u MATCH (ue:UserExercise) WHERE (u)-[:HAS_EXERCISE]->(ue) RETURN ue',
    GET_EXERCISES_WITH_NAME_SUBSTRING:
        'WITH $nameSubstring AS nameSubstring MATCH (e:Exercise) WHERE e.name CONTAINS nameSubstring RETURN e',
    GET_USER_EXERCISES:
        'WITH $userId AS userId MATCH (u:User)-[:HAS_EXERCISE]->(ue:UserExercise) where u.id = userId RETURN ue',
    GET_FRIEND_USER_EXERCISES:
        'WITH $username AS username, $friendUsername AS friendUsername MATCH (u:User)-[:IS_FRIEND]-(f:User) WHERE u.username = username AND f.username = friendUsername WITH f MATCH (f)-[:HAS_EXERCISE]->(ue:UserExercise) RETURN ue',
    // Also creates new Exercise and new UserExercise if they don't exist
    CREATE_WORKOUT_EXERCISE:
        'WITH $userId AS uId, $workoutExerciseId AS weId, $date AS d, $exerciseName AS eN, $reps AS r, $weights AS w MATCH (u:User) WHERE u.id = uId MERGE (e:Exercise { name: eN }) WITH e, u, eN, weId, d, r, w MERGE (e)<-[:REPRESENTS]-(ue:UserExercise { name: eN })<-[:HAS_EXERCISE]-(u) WITH ue, weId, d, r, w CREATE (we:WorkoutExercise{ id: weId, date: d, reps: r, weights: w })-[:IMPLEMENTS]->(ue)',
}

export default QUERIES
