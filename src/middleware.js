import { logReq } from './logger'
import { createId } from './helpers'
import { decodeAuthToken } from './auth'

export const requestIdMiddleware = (req, _, next) => {
    const reqId = createId()
    req.reqId = reqId
    logReq(reqId, 'request started')
    return next()
}

export const authenticationMiddleware = (req, _, next) => {
    const token = req.cookies.authToken
    if (token == null) {
        return next()
    }

    try {
        req.userId = decodeAuthToken(token).id
    } catch (err) {
        logReq(req.reqId, `invalid auth token: ${err}`)
    }

    return next()
}
