import bcrypt from 'bcrypt-nodejs'
import jsonWebToken from 'jsonwebtoken'

export const createToken = (payload, expiresIn) => {
    return jsonWebToken.sign(payload, process.env.JWT_PRIVATE, {
        expiresIn,
        algorithm: 'RS256',
    })
}

export const addTokenToResponse = (res, token) => {
    res.cookie('authToken', token, {
        maxAge: 604800000,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
    })
}

export const getUserIdFromToken = token => {
    if (token == null) {
        return null
    }

    const decoded = jsonWebToken.verify(token, process.env.JWT_PUBLIC, {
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
