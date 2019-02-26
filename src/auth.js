import bcrypt from 'bcrypt-nodejs'
import jsonWebToken from 'jsonwebtoken'

const authTokenCookieKey = 'authToken'
const jwtTokenAlgorithm = 'RS256'

export const createAuthToken = (payload, expiresIn) => {
    return jsonWebToken.sign(payload, process.env.AUTH_TOKEN_PRIVATE_KEY, {
        expiresIn: expiresIn || process.env.AUTH_TOKEN_EXPIRY,
        algorithm: jwtTokenAlgorithm,
    })
}

export const addAuthTokenToResponse = (res, token, maxAge) => {
    res.cookie(authTokenCookieKey, token, {
        maxAge: maxAge || process.env.AUTH_COOKIE_MAX_AGE,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
    })
}

export const removeAuthTokenFromResponse = res => {
    res.clearCookie(authTokenCookieKey)
}

export const decodeAuthToken = token => {
    if (token == null) {
        return null
    }

    return jsonWebToken.verify(token, process.env.AUTH_TOKEN_PUBLIC_KEY, {
        algorithms: [jwtTokenAlgorithm],
    })
}

export const createPasswordResetToken = (payload, expiresIn) => {
    return jsonWebToken.sign(
        payload,
        process.env.PASSWORD_RESET_TOKEN_PRIVATE_KEY,
        {
            expiresIn: expiresIn || process.env.PASSWORD_RESET_TOKEN_EXPIRY,
            algorithm: jwtTokenAlgorithm,
        }
    )
}

export const decodePasswordResetToken = token => {
    if (token == null) {
        return null
    }

    return jsonWebToken.verify(
        token,
        process.env.PASSWORD_RESET_TOKEN_PUBLIC_KEY,
        {
            algorithms: [jwtTokenAlgorithm],
        }
    )
}

export const createHash = str => {
    return bcrypt.hashSync(str)
}

export const compareHash = (str, hash) => {
    return bcrypt.compareSync(str, hash)
}
