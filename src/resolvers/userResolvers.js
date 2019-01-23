import { createJwt, createHash, compareHash } from '../auth'
import { getOneRecord, runQuery } from '../database/helpers'
import QUERIES from '../database/queries/users'

export const signUp = async (dbDriver, email, username, password) => {
    const s = dbDriver.session()

    const userWithEmail = await getOneRecord(s, QUERIES.GET_USER_BY_EMAIL, {
        email,
    })
    if (userWithEmail) {
        s.close()
        throw new Error('Email already in use')
    }

    const userWithUsername = await getOneRecord(
        s,
        QUERIES.GET_USER_BY_USERNAME,
        {
            username,
        }
    )
    if (userWithUsername) {
        s.close()
        throw new Error('Username already in use')
    }

    await runQuery(s, QUERIES.CREATE_USER, {
        email,
        username,
        passwordHash: createHash(password),
    })
    s.close()

    return createJwt('1y', { username, email })
}

export const logIn = async (dbDriver, email, password) => {
    const s = dbDriver.session()
    const userWithEmail = await getOneRecord(s, QUERIES.GET_USER_BY_EMAIL, {
        email,
    })
    s.close()

    if (userWithEmail) {
        const { username, passwordHash } = userWithEmail
        const isValidPassword = compareHash(password, passwordHash)
        if (isValidPassword) {
            return createJwt('1d', { username, email })
        }
    }
    throw new Error('The email or password was incorrect')
}
