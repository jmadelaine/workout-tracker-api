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
// CREATING USERS
// --------------------------------

// Check if user exists
// if exists, returns 'jonny', else returns null
MATCH (u:User)
WHERE u.username = 'jonny'
RETURN u.username

// Create user on sign up
// make sure to check if user with username already exists
CREATE (u:User{username:'jonny', passwordHash:'hash',passwordSalt:'salt'})
// We should probably return something here to show success

// --------------------------------
// CREATING EXERCISES
// --------------------------------

// Return list of Exercises for dropdown selector
MATCH (e:Exercise) RETURN e

// Add workout exercise
// Checks if there is an Exercise with the selected name, if not it creates one.
// Then does the same for the UserExercise.
// Relates UserExercise to Exercise and User
WITH 'bench press' AS exName, 'nicky' AS username
MATCH (u:User)
WHERE u.username = username
MERGE (e:Exercise{name:exName})
WITH e, u, exName
MERGE (e)<-[:REPRESENTS]-(ue:UserExercise{name:exName})<-[:HAS_EXERCISE]-(u)
WITH ue
CREATE (we:WorkoutExercise{date:'2019-01-19'})-[:IMPLEMENTS]->(ue)


