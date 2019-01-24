import { openSession, closeSession } from '../database/dbConnector'
import { createJwt, createHash, compareHash } from '../auth'
import { createId } from '../helpers'
import { getOneRecord, runQuery } from '../database/helpers'
import QUERIES from '../database/queries/user'

export const signUp = async (dbDriver, email, username, password) => {
    const s = openSession(dbDriver)

    const userWithEmail = await getOneRecord(s, QUERIES.GET_USER_BY_EMAIL, {
        email,
    })
    if (userWithEmail) {
        closeSession(s)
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
        closeSession(s)
        throw new Error('Username already in use')
    }

    const id = createId()
    await runQuery(s, QUERIES.CREATE_USER, {
        id,
        email,
        username,
        passwordHash: createHash(password),
    })
    closeSession(s)

    return createJwt('1y', { id, username })
}

export const logIn = async (dbDriver, email, password) => {
    const s = openSession(dbDriver)
    const userWithEmail = await getOneRecord(s, QUERIES.GET_USER_BY_EMAIL, {
        email,
    })
    closeSession(s)

    if (userWithEmail) {
        const { id, username, passwordHash } = userWithEmail
        const isValidPassword = compareHash(password, passwordHash)
        if (isValidPassword) {
            return createJwt('1d', { id, username })
        }
    }
    throw new Error('The email or password was incorrect')
}
