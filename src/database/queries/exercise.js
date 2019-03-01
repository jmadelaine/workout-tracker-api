const QUERIES = {
    GET_ALL_EXERCISES: 'MATCH (e:Exercise) RETURN e.name AS name',
    GET_EXERCISES_BY_NAME_SUBSTRING:
        'WITH $nameSubstring AS nameSubstring MATCH (e:Exercise) WHERE e.name CONTAINS nameSubstring RETURN e.name AS name',
    GET_EXERCISES_WITH_IMPLEMENTED_DATA_BY_NAME_SUBSTRING:
        'WITH $userId AS userId, $nameSubstring AS nameSubstring MATCH (e:Exercise) WHERE e.name CONTAINS nameSubstring WITH e, userId MATCH (u:User) WHERE u.id = userId WITH u,e OPTIONAL MATCH (u)-[has:HAS_EXERCISE]->(ue:UserExercise)-[:REPRESENTS]->(e) WITH e, ue, has OPTIONAL MATCH (:UserExercise)-[rep:REPRESENTS]->(e) RETURN e.name AS name, toInteger(count(rep)) AS usersWhoImplementedCount, has IS NOT NULL AS hasUserImplemented',
    GET_EXERCISES_WITH_IMPLEMENTED_DATA_FOR_USER:
        'WITH $userId AS userId MATCH (u:User) WHERE u.id = userId WITH u MATCH (u)-[:HAS_EXERCISE]->(:UserExercise)-[:REPRESENTS]->(e:Exercise) WITH e MATCH (:UserExercise)-[rep:REPRESENTS]->(e) RETURN e.name AS name, toInteger(count(rep)) AS usersWhoImplementedCount, toBoolean(true) AS hasUserImplemented',
    GET_USER_EXERCISES:
        'WITH $userId AS uId MATCH (u:User) WHERE u.id = uId WITH u MATCH (ue:UserExercise) WHERE (u)-[:HAS_EXERCISE]->(ue) RETURN ue.name AS name',
    CREATE_WORKOUT_EXERCISE:
        'WITH $userId AS uId, $workoutExerciseId AS weId, $date AS d, $exerciseName AS eN, $reps AS r, $weights AS w MATCH (u:User) WHERE u.id = uId MERGE (e:Exercise { name: eN }) WITH e, u, eN, weId, d, r, w MERGE (e)<-[:REPRESENTS]-(ue:UserExercise { name: eN })<-[:HAS_EXERCISE]-(u) WITH ue, weId, d, r, w CREATE (we:WorkoutExercise{ id: weId, date: d, reps: r, weights: w })-[:IMPLEMENTS]->(ue)',
}

export default QUERIES
