import bcrypt from 'bcrypt-nodejs'
import jsonWebToken from 'jsonwebtoken'

export const createAuthToken = (payload, expiresIn) => {
    return jsonWebToken.sign(payload, process.env.AUTH_TOKEN_PRIVATE_KEY, {
        expiresIn: expiresIn || process.env.AUTH_TOKEN_EXPIRY,
        algorithm: 'RS256',
    })
}

export const addAuthTokenToResponse = (res, token, maxAge) => {
    res.cookie('authToken', token, {
        maxAge: maxAge || process.env.AUTH_COOKIE_MAX_AGE,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
    })
}

export const getUserIdFromToken = token => {
    if (token == null) {
        return null
    }

    const decoded = jsonWebToken.verify(token, process.env.AUTH_TOKEN_PUBLIC_KEY, {
        algorithms: ['RS256'],
    })

    return decoded.id
}

export const createHash = str => {
    return bcrypt.hashSync(str)
}

export const compareHash = (str, hash) => {
    return bcrypt.compareSync(str, hash)
}
