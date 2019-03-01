const QUERIES = {
    GET_USER_BY_ID:
        'WITH $id AS id MATCH (u:User) WHERE u.id = id RETURN u.isLockedOut AS isLockedOut, u.failedConsecutiveSignInAttempts AS failedConsecutiveSignInAttempts, u.lastSignIn AS lastSignIn, u.id AS id, u.isActive AS isActive, u.email AS email, u.passwordHash AS passwordHash, u.isEmailVerified AS isEmailVerified, u.username AS username',
    GET_USER_BY_EMAIL:
        'WITH $email AS email MATCH (u:User) WHERE u.email = email RETURN u.isLockedOut AS isLockedOut, u.failedConsecutiveSignInAttempts AS failedConsecutiveSignInAttempts, u.lastSignIn AS lastSignIn, u.id AS id, u.isActive AS isActive, u.email AS email, u.passwordHash AS passwordHash, u.isEmailVerified AS isEmailVerified, u.username AS username',
    GET_USER_BY_USERNAME:
        'WITH $username AS username MATCH (u:User) WHERE u.username = username RETURN u.username AS username',
    CREATE_USER:
        'WITH $id AS id, $username AS username, $email AS email, $passwordHash AS passwordHash CREATE (u:User { id: id, username: username, email: email, passwordHash: passwordHash, isEmailVerified: toBoolean(false), isLockedOut: toBoolean(false), failedConsecutiveSignInAttempts: toInteger(0), isActive: toBoolean(true), lastSignIn: datetime() })',
    LOCK_USER:
        'WITH $id AS id MATCH (u:User) WHERE u.id = id SET u.isLockedOut = true',
    SET_USER_LAST_SIGN_IN:
        'WITH $id AS id MATCH (u:User) WHERE u.id = id SET u.lastSignIn = datetime()',
    SET_USER_FAILED_CONSECUTIVE_SIGN_IN_ATTEMPTS:
        'WITH $id AS id, $failedConsecutiveSignInAttempts AS failedAttempts MATCH (u:User) WHERE u.id = id SET u.failedConsecutiveSignInAttempts = toint(failedAttempts)',
    SET_USER_EMAIL_VERIFIED:
        'WITH $id AS id, $isEmailVerified AS isEmailVerified MATCH (u:User) WHERE u.id = id SET u.isEmailVerified = toBoolean(isEmailVerified)',
    SET_USER_PASSWORD_RESET_HASH:
        'WITH $id AS id, $passwordResetHash AS passwordResetHash MATCH (u:User) WHERE u.id = id SET u.passwordResetHash = passwordResetHash',
}

// TODO
// add the following fields to user:
// 'last logged in'

export default QUERIES
