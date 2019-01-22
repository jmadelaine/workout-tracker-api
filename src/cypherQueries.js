const QUERIES = {
    // --------------------------------
    // USERS
    // --------------------------------

    // Can be used to check if user exists
    GET_USER_BY_USERNAME:
        'WITH $username AS username MATCH (u:User) WHERE u.username = username RETURN u',
    GET_USER_BY_EMAIL:
        'WITH $email AS email MATCH (u:User) WHERE u.email = email RETURN u',
    // Make sure to check if username already exists
    // We should probably return something here to show success
    CREATE_USER:
        'WITH $username AS username, $email AS email, $passwordHash AS passwordHash CREATE (u:User { username: username, email: email, passwordHash: passwordHash })',

    // --------------------------------
    // FRIENDS
    // --------------------------------

    // TODO:
    // set date friend request sent
    // set date friend request accepted 'became friends'

    GET_FRIENDS:
        'WITH $username AS username MATCH (u:User)-[friendship:IS_FRIEND]-(f:User) WHERE u.username = username AND friendship.accepted = true RETURN f',
    GET_SENT_FRIEND_REQUESTS:
        'WITH $username AS username MATCH (u:User)-[friendship:IS_FRIEND]->(f:User) WHERE u.username = username AND friendship.accepted = false RETURN f',
    GET_RECEIVED_FRIEND_REQUESTS:
        'WITH $username AS username MATCH (u:User)<-[friendship:IS_FRIEND]-(f:User) WHERE u.username = username AND friendship.accepted = false RETURN f',
    SEND_FRIEND_REQUEST:
        'WITH $username AS senderUsername, $friendUsername AS receiverUsername MATCH (sender:User) WHERE sender.username = senderUsername WITH sender, receiverUsername MATCH (receiver:User) WHERE receiver.username = receiverUsername WITH sender, receiver OPTIONAL MATCH (sender)-[f:IS_FRIEND]-(receiver) WITH f, sender, receiver FOREACH(f IN CASE WHEN f IS NULL THEN [1] ELSE [] END | CREATE (sender)-[:IS_FRIEND { accepted: false } ]->(receiver))',
    CANCEL_FRIEND_REQUEST:
        'WITH $username AS senderUsername, $friendUsername AS receiverUsername MATCH (sender:User)-[friendship:IS_FRIEND]->(receiver:User) WHERE sender.username = senderUsername AND receiver.username = receiverUsername AND friendship.accepted = false DELETE friendship',
    ACCEPT_FRIEND_REQUEST:
        'WITH $senderUsername AS senderUsername, $username AS receiverUsername MATCH (sender:User)-[friendship:IS_FRIEND]->(receiver:User) WHERE sender.username = senderUsername AND receiver.username = receiverUsername AND friendship.accepted = false SET friendship.accepted = true',
    DECLINE_FRIEND_REQUEST:
        'WITH $senderUsername AS senderUsername, $username AS receiverUsername MATCH (sender:User)-[friendship:IS_FRIEND]->(receiver:User) WHERE sender.username = senderUsername AND receiver.username = receiverUsername AND friendship.accepted = false DELETE friendship',
    UNFRIEND:
        'WITH $username AS senderUsername, $friendUsername AS receiverUsername MATCH (sender:User)-[friendship:IS_FRIEND]-(receiver:User) WHERE sender.username = senderUsername AND receiver.username = receiverUsername AND friendship.accepted = true DELETE friendship',

    // --------------------------------
    // EXERCISES
    // --------------------------------

    GET_EXERCISES: 'MATCH (e:Exercise) RETURN e',

    // --------------------------------
    // USER EXERCISES
    // --------------------------------

    GET_USER_EXERCISES:
        'WITH $username AS username MATCH (u:User)-[:HAS_EXERCISE]->(ue:UserExercise) where u.username = username RETURN ue',
    GET_FRIEND_USER_EXERCISES:
        'WITH $username AS username, $friendUsername AS friendUsername MATCH (u:User)-[:IS_FRIEND]-(f:User) WHERE u.username = username AND f.username = friendUsername WITH f MATCH (f)-[:HAS_EXERCISE]->(ue:UserExercise) RETURN ue',

    // --------------------------------
    // WORKOUT EXERCISES
    // --------------------------------

    // Also creates new Exercise and new UserExercise if they don't exist
    CREATE_WORKOUT_EXERCISE:
        'WITH $username AS username, $exerciseName AS exerciseName, $date AS date, $workSetsReps AS workSetsReps, $workSetsWeightsInGrams AS workSetsWeightsInGrams MATCH (u:User) WHERE u.username = username MERGE (e:Exercise { name: exerciseName }) WITH e, u, exerciseName, date, workSetsReps, workSetsWeightsInGrams MERGE (e)<-[:REPRESENTS]-(ue:UserExercise { name: exerciseName })<-[:HAS_EXERCISE]-(u) WITH ue, date, workSetsReps, workSetsWeightsInGrams CREATE (we:WorkoutExercise{ date: date, workSetsReps: workSetsReps, workSetsWeightsInGrams: workSetsWeightsInGrams })-[:IMPLEMENTS]->(ue)',
}

export default QUERIES

// // --------------------------------
// // INITIAL SETUP
// // --------------------------------

// // User must have a username
// CREATE CONSTRAINT ON (u:User) ASSERT exists(u.username)

// // User username must be unique
// CREATE CONSTRAINT ON (u:User) ASSERT u.username IS UNIQUE

// // User must have an email
// CREATE CONSTRAINT ON (u:User) ASSERT exists(u.email)

// // User email must be unique
// CREATE CONSTRAINT ON (u:User) ASSERT u.email IS UNIQUE

// // User must have a password hash
// CREATE CONSTRAINT ON (u:User) ASSERT exists(u.passwordHash)

// // Exercise must have a name
// CREATE CONSTRAINT ON (e:Exercise) ASSERT exists(e.name)

// // Exercise name must be unique
// CREATE CONSTRAINT ON (e:Exercise) ASSERT e.name IS UNIQUE

// // UserExercise must have a name
// CREATE CONSTRAINT ON (ue:UserExercise) ASSERT exists(ue.name)

// // WorkoutExercise must have a date
// CREATE CONSTRAINT ON (ue:UserExercise) ASSERT exists(ue.name)
