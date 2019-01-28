import { logReq, obfuscateString } from '../logger'
import { openSession, closeSession } from '../database/dbConnector'
import { createHash, compareHash, createToken, addTokenToResponse } from '../auth'
import { createId } from '../helpers'
import { getOneRecord, runQuery } from '../database/helpers'
import QUERIES from '../database/queries/user'
import { UserInputError } from 'apollo-server'

// TODO: perhaps return just userId or even a boolean from db to reduce data transfer load
export const userExists = async (dbDriver, id) => {
    const s = openSession(dbDriver)
    const user = await getOneRecord(s, QUERIES.GET_USER_BY_ID, {
        id,
    })
    closeSession(s)
    return user !== null
}

export const signUp = async (dbDriver, { email, username, password }, { res, reqId }) => {
    logReq(reqId, `signup attempt | email:'${obfuscateString(email)}', username:'${username}'`)
    const s = openSession(dbDriver)

    const userWithEmail = await getOneRecord(s, QUERIES.GET_USER_BY_EMAIL, {
        email,
    })
    if (userWithEmail) {
        closeSession(s)
        logReq(reqId, `signup failed | reason: email in use`)
        throw new UserInputError('email address is taken')
    }

    const userWithUsername = await getOneRecord(s, QUERIES.GET_USER_BY_USERNAME, {
        username,
    })
    if (userWithUsername) {
        closeSession(s)
        logReq(reqId, `signup failed | reason: username in use`)
        throw new UserInputError('username is taken')
    }

    const id = createId()
    await runQuery(s, QUERIES.CREATE_USER, {
        id,
        email,
        username,
        passwordHash: createHash(password),
    })
    closeSession(s)

    logReq(reqId, `signup successful | userId:'${id}'`)
    const token = createToken({ id, username }, '1d')
    addTokenToResponse(res, token)
    return true
}

export const signIn = async (dbDriver, { email, password }, { res, reqId }) => {
    logReq(reqId, `login attempt | email:'${obfuscateString(email)}'`)
    const s = openSession(dbDriver)
    const userWithEmail = await getOneRecord(s, QUERIES.GET_USER_BY_EMAIL, {
        email,
    })
    closeSession(s)

    if (userWithEmail) {
        const { id, username, passwordHash } = userWithEmail
        const isValidPassword = compareHash(password, passwordHash)
        if (isValidPassword) {
            logReq(reqId, `login successful | userId:'${id}'`)
            const token = createToken({ id, username }, '1d')
            addTokenToResponse(res, token)
            return true
        }
    }
    logReq(reqId, 'login failed | reason: incorrect email or password')
    return false
}
