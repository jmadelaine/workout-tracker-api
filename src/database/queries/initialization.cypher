// User must have a username
CREATE CONSTRAINT ON (u:User) ASSERT exists(u.username)

// User username must be unique
CREATE CONSTRAINT ON (u:User) ASSERT u.username IS UNIQUE

// User must have an email
CREATE CONSTRAINT ON (u:User) ASSERT exists(u.email)

// User email must be unique
CREATE CONSTRAINT ON (u:User) ASSERT u.email IS UNIQUE

// User must have a password hash
CREATE CONSTRAINT ON (u:User) ASSERT exists(u.passwordHash)

// Exercise must have a name
CREATE CONSTRAINT ON (e:Exercise) ASSERT exists(e.name)

// Exercise name must be unique
CREATE CONSTRAINT ON (e:Exercise) ASSERT e.name IS UNIQUE

// UserExercise must have a name
CREATE CONSTRAINT ON (ue:UserExercise) ASSERT exists(ue.name)

// WorkoutExercise must have a date
CREATE CONSTRAINT ON (ue:UserExercise) ASSERT exists(ue.name)
