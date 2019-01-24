const QUERIES = {
    GET_USER_BY_ID: 'WITH $id AS id MATCH (u:User) WHERE u.id = id RETURN u',
    GET_USER_BY_EMAIL:
        'WITH $email AS email MATCH (u:User) WHERE u.email = email RETURN u',
    GET_USER_BY_USERNAME:
        'WITH $username AS username MATCH (u:User) WHERE u.username = username RETURN u',
    CREATE_USER:
        'WITH $id AS id, $username AS username, $email AS email, $passwordHash AS passwordHash CREATE (u:User { id: id, username: username, email: email, passwordHash: passwordHash, isLockedOut: false, isActive: true })',
}

// TODO
// add the following fields:
// 'last logged in'

export default QUERIES
