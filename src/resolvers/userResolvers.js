import { logReq, obfuscateString } from '../logger'
import { openSession, closeSession } from '../database/dbConnector'
import { createJwt, createHash, compareHash } from '../auth'
import { createId } from '../helpers'
import { getOneRecord, runQuery } from '../database/helpers'
import QUERIES from '../database/queries/user'

// TODO: perhaps return just userId or even a boolean from db to reduce data transfer load
export const userExists = async (dbDriver, id) => {
    const s = openSession(dbDriver)
    const user = await getOneRecord(s, QUERIES.GET_USER_BY_ID, {
        id,
    })
    closeSession(s)
    return user !== null
}

export const signUp = async (dbDriver, reqId, email, username, password) => {
    logReq(
        reqId,
        `signup attempt, email:${obfuscateString(email)} username:${username}`
    )
    const s = openSession(dbDriver)

    const userWithEmail = await getOneRecord(s, QUERIES.GET_USER_BY_EMAIL, {
        email,
    })
    if (userWithEmail) {
        closeSession(s)
        logReq(reqId, `signup failed, email in use`)
        return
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
        logReq(reqId, `signup failed, username in use`)
        return
    }

    const id = createId()
    await runQuery(s, QUERIES.CREATE_USER, {
        id,
        email,
        username,
        passwordHash: createHash(password),
    })
    closeSession(s)

    logReq(reqId, `signup successful`)

    return createJwt('1y', { id, username })
}

export const logIn = async (dbDriver, reqId, email, password) => {
    logReq(reqId, `login attempt, email:${obfuscateString(email)}`)
    const s = openSession(dbDriver)
    const userWithEmail = await getOneRecord(s, QUERIES.GET_USER_BY_EMAIL, {
        email,
    })
    closeSession(s)

    if (userWithEmail) {
        const { id, username, passwordHash } = userWithEmail
        const isValidPassword = compareHash(password, passwordHash)
        if (isValidPassword) {
            logReq(reqId, `login successful`)
            return createJwt('1d', { id, username })
        }
    }
    logReq(reqId, 'Login failed, incorrect email or password')
}
