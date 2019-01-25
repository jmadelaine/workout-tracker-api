import bcrypt from 'bcrypt-nodejs'
import jsonWebToken from 'jsonwebtoken'

export const createJwt = (expiresIn, payload) => {
    return jsonWebToken.sign(payload, process.env.JWT_PRIVATE, {
        expiresIn: '12h',
        algorithm: 'RS256',
    })
}

export const getUserIdFromAuthHeader = authHeader => {
    if (authHeader == null) {
        return {}
    }

    const tkn = authHeader.slice(7, authHeader.length)
    const decoded = jsonWebToken.verify(
        tkn,
        process.env.JWT_PUBLIC,
        {
            algorithms: ['RS256'],
        }
        // (err, decoded) => {
        //     if (err) {
        //         throw new Error('Invalid token')
        //     }
        //     console.log(decoded)
        // }
    )

    const userId = decoded.id
    return { userId }
}

export const createHash = str => {
    return bcrypt.hashSync(str)
}

export const compareHash = (str, hash) => {
    return bcrypt.compareSync(str, hash)
}
