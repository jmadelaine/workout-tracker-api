import { logReq } from './logger'
import { createId } from './helpers'
import { getUserIdFromToken } from './auth'

export const requestIdMiddleware = (req, res, next) => {
    const reqId = createId()
    req.reqId = reqId
    logReq(reqId, 'request started')
    return next()
}

export const authMiddleware = (req, res, next) => {
    const token = req.cookies.authToken
    if (token == null) {
        return next()
    }

    try {
        req.userId = getUserIdFromToken(token)
    } catch (err) {
        logReq(req.reqId, `invalid auth token: ${err}`)
    }

    return next()
}
