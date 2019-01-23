const QUERIES = {
    GET_USER_BY_EMAIL:
        'WITH $email AS email MATCH (u:User) WHERE u.email = email RETURN u',
    GET_USER_BY_USERNAME:
        'WITH $username AS username MATCH (u:User) WHERE u.username = username RETURN u',
    CREATE_USER:
        'WITH $username AS username, $email AS email, $passwordHash AS passwordHash CREATE (u:User { username: username, email: email, passwordHash: passwordHash })',
}

// TODO

// add the following fields:
// 'last logged in'
// 'locked out'
// deactivated'

export default QUERIES
