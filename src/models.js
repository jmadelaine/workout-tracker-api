export const createUserModel = (email, username, passwordHash) => {
    return {
        email,
        username,
        passwordHash,
    }
}
