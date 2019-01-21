// --------------------------------
// INITIAL SETUP
// --------------------------------

// User must have a username
CREATE CONSTRAINT ON (u:User) ASSERT exists(u.username)

// User username must be unique
CREATE CONSTRAINT ON (u:User) ASSERT u.username IS UNIQUE

// User must have a password hash
CREATE CONSTRAINT ON (u:User) ASSERT exists(u.passwordHash)

// User must have a password salt
CREATE CONSTRAINT ON (u:User) ASSERT exists(u.passwordSalt)

// Exercise must have a name
CREATE CONSTRAINT ON (e:Exercise) ASSERT exists(e.name)

// Exercise name must be unique
CREATE CONSTRAINT ON (e:Exercise) ASSERT e.name IS UNIQUE

// UserExercise must have a name
CREATE CONSTRAINT ON (ue:UserExercise) ASSERT exists(ue.name)

// WorkoutExercise must have a date
CREATE CONSTRAINT ON (ue:UserExercise) ASSERT exists(ue.name)


// --------------------------------
// USERS
// --------------------------------

// Check if user exists
// if exists, returns 'jonny', else returns null
MATCH (u:User)
WHERE u.username = 'jonny'
RETURN u.username

// Create user on sign up
// make sure to check if user with username already exists
CREATE (u:User { username: 'jonny', passwordHash: 'hash', passwordSalt: 'salt' })
// We should probably return something here to show success

// --------------------------------
// FRIENDS
// --------------------------------

// still need to implement:
// set date friend request sent
// set date friend request accepted 'became friends'

// Get list of friends
WITH 'jonny' AS username
MATCH (u:User)-[friendship:IS_FRIEND]-(f:User)
WHERE u.username = username
AND friendship.accepted = true
RETURN f

// Get list of sent requests
WITH 'jonny' AS username
MATCH (u:User)-[friendship:IS_FRIEND]->(f:User)
WHERE u.username = username
AND friendship.accepted = false
RETURN f

// Get list of recieved requests
WITH 'jonny' AS username
MATCH (u:User)<-[friendship:IS_FRIEND]-(f:User)
WHERE u.username = username
AND friendship.accepted = false
RETURN f

// Send friend request
WITH 'jonny' AS senderUsername, 'nicky' AS receiverUsername
MATCH (sender:User)
WHERE sender.username = senderUsername
WITH sender, receiverUsername
MATCH (receiver:User)
WHERE receiver.username = receiverUsername
WITH sender, receiver
OPTIONAL MATCH (sender)-[f:IS_FRIEND]-(receiver)
WITH f, sender, receiver
FOREACH(f IN CASE WHEN f IS NULL THEN [1] ELSE [] END | CREATE (sender)-[:IS_FRIEND { accepted: false } ]->(receiver))

// Cancel sent friend request
WITH 'jonny' AS senderUsername, 'nicky' AS receiverUsername
MATCH (sender:User)-[friendship:IS_FRIEND]->(receiver:User)
WHERE sender.username = senderUsername
AND receiver.username = receiverUsername
AND friendship.accepted = false
DELETE friendship

// Accept friend request
WITH 'jonny' AS senderUsername, 'nicky' AS receiverUsername
MATCH (sender:User)-[friendship:IS_FRIEND]->(receiver:User)
WHERE sender.username = senderUsername
AND receiver.username = receiverUsername
AND friendship.accepted = false
SET friendship.accepted = true

// Decline received friend request // This is same code as Cancel above
WITH 'jonny' AS senderUsername, 'nicky' AS receiverUsername
MATCH (sender:User)-[friendship:IS_FRIEND]->(receiver:User)
WHERE sender.username = senderUsername
AND receiver.username = receiverUsername
AND friendship.accepted = false
DELETE friendship

// Unfriend
WITH 'jonny' AS senderUsername, 'nicky' AS receiverUsername
MATCH (sender:User)-[friendship:IS_FRIEND]-(receiver:User)
WHERE sender.username = senderUsername
AND receiver.username = receiverUsername
AND friendship.accepted = true
DELETE friendship

// --------------------------------
// EXERCISES
// --------------------------------

// Return list of Exercises for dropdown selector
MATCH (e:Exercise) RETURN e

// Add workout exercise
// Checks if there is an Exercise with the selected name, if not it creates one.
// Then does the same for the UserExercise.
// Relates UserExercise to Exercise and User
WITH
'bench press' AS exName,
'jonny' AS username,
'2019-01-20' AS date,
[5, 5, 5, 5, 5] AS workSetsReps,
[6000, 7000, 8000, 9000, 10000] AS workSetsWeightsInGrams
MATCH (u:User)
WHERE u.username = username
MERGE (e:Exercise { name: exName })
WITH e, u, exName, date, workSetsReps, workSetsWeightsInGrams
MERGE (e)<-[:REPRESENTS]-(ue:UserExercise { name: exName })<-[:HAS_EXERCISE]-(u)
WITH ue, date, workSetsReps, workSetsWeightsInGrams
CREATE (we:WorkoutExercise{ date: date, workSetsReps: workSetsReps, workSetsWeightsInGrams: workSetsWeightsInGrams })-[:IMPLEMENTS]->(ue)

// --------------------------------
// USER EXERCISES
// --------------------------------

// Return list of a User's UserExercises for dropdown selector
WITH 'jonny' AS username
MATCH (u:User)-[:HAS_EXERCISE]->(ue:UserExercise)
where u.username = username
RETURN ue

// --------------------------------
// FRIEND USER EXERCISES
// --------------------------------

// Return list of a Friend's Exercises for dropdown selector
WITH 'jonny' AS username, 'nicky' AS friendUsername
MATCH (u:User)-[:IS_FRIEND]-(f:User)
WHERE u.username = username
AND f.username = friendUsername
WITH f
MATCH (f)-[:HAS_EXERCISE]->(ue:UserExercise)
RETURN ue


