// TODO: consider moving auth functionality to authResolvers file as user resolvers should
// be related to user actions such as changing settings, name, contact info, posting statuses etc

import { logReq, obfuscateString } from '../logger'
import { openSession, closeSession } from '../database/dbConnector'
import {
    createHash,
    compareHash,
    createAuthToken,
    addAuthTokenToResponse,
    createPasswordResetToken,
    decodePasswordResetToken,
    removeAuthTokenFromResponse,
} from '../auth'
import { createId } from '../helpers'
import * as emailManager from '../email/emailManager'
import { getOneRecord, runQuery } from '../database/helpers'
import QUERIES from '../database/queries/user'
import { UserInputError } from 'apollo-server-express'

// TODO: perhaps return just userId or even a boolean from db to reduce data transfer load
export const userExists = async (dbDriver, id) => {
    const s = openSession(dbDriver)
    const user = await getOneRecord(s, QUERIES.GET_USER_BY_ID, { id })
    // TODO: check if user email is verified
    closeSession(s)
    return user !== null
}

// TODO: should we refresh cookie too?
export const isUserAuthenticated = async (dbDriver, { req }) => {
    const { userId } = req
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
    if (Boolean(userWithEmail)) {
        logReq(reqId, `sign up failed | reason: email in use`)
        errorMessage = 'email is taken'
    }

    const userWithUsername = await getOneRecord(
        s,
        QUERIES.GET_USER_BY_USERNAME,
        { username }
    )
    if (Boolean(userWithUsername)) {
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

    // TODO: uncomment for prod
    // await emailManager.sendEmailVerificationEmail(email)
    logReq(reqId, `email verification sent to ${email}`)

    const token = createAuthToken({ id })
    addAuthTokenToResponse(res, token)
    return true
}

export const sendEmailVerificationEmail = async (
    dbDriver,
    { email },
    { req }
) => {
    const { reqId } = req

    // TODO: check if user with email exists
    // if exists, send email verification email

    return true
}

export const signIn = async (dbDriver, { email, password }, { req, res }) => {
    const { reqId } = req
    logReq(reqId, `sign in attempt | email:'${obfuscateString(email)}'`)
    const s = openSession(dbDriver)
    const userWithEmail = await getOneRecord(s, QUERIES.GET_USER_BY_EMAIL, {
        email,
    })

    if (!Boolean(userWithEmail)) {
        closeSession(s)
        logReq(reqId, 'sign in failed | reason: incorrect email')
        throw new UserInputError('incorrect credentials')
    }

    const {
        id,
        passwordHash,
        isEmailVerified,
        isLockedOut,
        failedConsecutiveSignInAttempts,
        isActive,
    } = userWithEmail
    const numericFailedConsecutiveSignInAttempt = parseInt(
        failedConsecutiveSignInAttempts
    )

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

    if (!isEmailVerified) {
        closeSession(s)
        logReq(reqId, 'sign in failed | reason: email not verified')
        throw new UserInputError('email not verified')
    }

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

export const signOut = async ({ req, res }) => {
    const { reqId, userId } = req
    logReq(reqId, `sign out | userId: ${userId}`)
    removeAuthTokenFromResponse(res)
    return true
}

export const sendForgotPasswordEmail = async (dbDriver, { email }, { req }) => {
    const { reqId } = req
    logReq(
        reqId,
        `forgot password email requested | email:'${obfuscateString(email)}'`
    )

    const s = openSession(dbDriver)
    const userWithEmail = await getOneRecord(s, QUERIES.GET_USER_BY_EMAIL, {
        email,
    })

    if (!Boolean(userWithEmail)) {
        closeSession(s)
        logReq(
            reqId,
            'forgot password email request failed | reason: no user with email'
        )
        return true
    }

    const passwordResetToken = createPasswordResetToken({ email })
    const passwordResetHash = createHash(passwordResetToken)

    runQuery(s, QUERIES.SET_USER_PASSWORD_RESET_HASH, { passwordResetHash })
    closeSession(s)

    // send email to user containing passwordResetToken
    console.log(
        `http://localhost:4000/resetPassword?resetToken=${passwordResetToken}`
    )
    return true
}

export const isPasswordResetTokenValid = async (
    dbDriver,
    { passwordResetToken },
    { req }
) => {
    return true // TODO: remove if not development
    const { reqId } = req
    logReq(reqId, `validating password reset token'`)

    let email = null
    try {
        const decoded = decodePasswordResetToken(passwordResetToken)
        email = decoded.email
    } catch (err) {
        logReq(req.reqId, `invalid password reset token: ${err}`)
    }

    if (email == null) {
        return false
    }

    const s = openSession(dbDriver)
    const userWithEmail = await getOneRecord(s, QUERIES.GET_USER_BY_EMAIL, {
        email,
    })

    if (userWithEmail == null) {
        closeSession(s)
        logReq(
            reqId,
            'validating password reset token failed | reason: no user with email'
        )
        return false
    }

    return true
}

export const resetPassword = async (
    dbDriver,
    { password },
    { req, passwordResetToken }
) => {
    return true // TODO: dev only
    const { reqId } = req
    logReq(reqId, `reset password request'`)
}
