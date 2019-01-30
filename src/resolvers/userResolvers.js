import { logReq, obfuscateString } from '../logger'
import { openSession, closeSession, dbParseInt } from '../database/dbConnector'
import {
    createHash,
    compareHash,
    createAuthToken,
    addAuthTokenToResponse,
} from '../auth'
import { createId } from '../helpers'
import { getOneRecord, runQuery } from '../database/helpers'
import QUERIES from '../database/queries/user'
import { UserInputError } from 'apollo-server'

// TODO: perhaps return just userId or even a boolean from db to reduce data transfer load
export const userExists = async (dbDriver, id) => {
    const s = openSession(dbDriver)
    const user = await getOneRecord(s, QUERIES.GET_USER_BY_ID, { id })
    closeSession(s)
    return user !== null
}

// TODO: should we refresh cookie too?
export const isUserAuthenticated = async (dbDriver, { userId }) => {
    if (userId != null) {
        return await userExists(dbDriver, userId)
    }
    return false
}

export const signUp = async (
    dbDriver,
    { email, username, password },
    { req, res }
) => {
    const { reqId } = req
    logReq(
        reqId,
        `sign up attempt | email:'${obfuscateString(
            email
        )}', username:'${username}'`
    )
    const s = openSession(dbDriver)

    let errorMessage = ''

    const userWithEmail = await getOneRecord(s, QUERIES.GET_USER_BY_EMAIL, {
        email,
    })
    if (userWithEmail) {
        logReq(reqId, `sign up failed | reason: email in use`)
        errorMessage = 'email is taken'
    }

    const userWithUsername = await getOneRecord(
        s,
        QUERIES.GET_USER_BY_USERNAME,
        { username }
    )
    if (userWithUsername) {
        logReq(reqId, `sign up failed | reason: username in use`)
        errorMessage += 'username is taken'
    }

    if (errorMessage.length > 0) {
        closeSession(s)
        throw new UserInputError(errorMessage)
    }

    const id = createId()
    await runQuery(s, QUERIES.CREATE_USER, {
        id,
        email,
        username,
        passwordHash: createHash(password),
    })
    closeSession(s)

    logReq(reqId, `sign up successful | userId:'${id}'`)
    const token = createAuthToken({ id })
    addAuthTokenToResponse(res, token)
    return true
}

export const signIn = async (dbDriver, { email, password }, { req, res }) => {
    const { reqId } = req
    logReq(reqId, `sign in attempt | email:'${obfuscateString(email)}'`)
    const s = openSession(dbDriver)
    const userWithEmail = await getOneRecord(s, QUERIES.GET_USER_BY_EMAIL, {
        email,
    })

    if (userWithEmail == null) {
        closeSession(s)
        logReq(reqId, 'sign in failed | reason: incorrect email')
        throw new UserInputError('incorrect credentials')
    }

    const {
        id,
        passwordHash,
        isLockedOut,
        failedConsecutiveSignInAttempts,
        isActive,
    } = userWithEmail
    const numericFailedConsecutiveSignInAttempt = parseInt(
        failedConsecutiveSignInAttempts
    )
    if (!isActive) {
        closeSession(s)
        logReq(reqId, 'sign in failed | reason: user is deactivated')
        throw new UserInputError('user is deactivated')
    }

    if (isLockedOut) {
        closeSession(s)
        logReq(reqId, 'sign in failed | reason: user is locked out')
        throw new UserInputError('user is locked out')
    }

    const isValidPassword = compareHash(password, passwordHash)
    if (!isValidPassword) {
        logReq(reqId, 'sign in failed | reason: incorrect password')
        const failedAttempts = numericFailedConsecutiveSignInAttempt + 1
        let errMsg = 'incorrect credentials'

        const maxConsecutiveFailedSignInAttempts = 3
        if (failedAttempts >= maxConsecutiveFailedSignInAttempts) {
            await runQuery(s, QUERIES.LOCK_USER, { id })
            logReq(
                reqId,
                `user locked out | reason: ${failedAttempts} failed consecutive sign in attempts`
            )
            if (failedAttempts > maxConsecutiveFailedSignInAttempts) {
                logReq(
                    reqId,
                    `user attempting to sign in with ${failedAttempts} failed consecutive sign in attempts. Account should be locked after ${maxConsecutiveFailedSignInAttempts}.`,
                    true
                )
            }
            errMsg = 'user is locked out'
        }

        await runQuery(
            s,
            QUERIES.SET_USER_FAILED_CONSECUTIVE_SIGN_IN_ATTEMPTS,
            { id, failedConsecutiveSignInAttempts: failedAttempts.toString() }
        )
        closeSession(s)

        // TODO: we could send remaining attempts back to client
        throw new UserInputError(errMsg)
    }

    if (numericFailedConsecutiveSignInAttempt > 0) {
        await runQuery(
            s,
            QUERIES.SET_USER_FAILED_CONSECUTIVE_SIGN_IN_ATTEMPTS,
            { id, failedConsecutiveSignInAttempts: '0' }
        )
    }
    await runQuery(s, QUERIES.SET_USER_LAST_SIGN_IN, { id })

    closeSession(s)
    logReq(reqId, `sign in successful | userId:'${id}'`)
    const token = createAuthToken({ id })
    addAuthTokenToResponse(res, token)
    return true
}
