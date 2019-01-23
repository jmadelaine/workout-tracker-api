import bcrypt from 'bcrypt-nodejs'
import jsonWebToken from 'jsonwebtoken'

export const createJwt = (expiresIn, payload) => {
    return jsonWebToken.sign(payload, process.env.JWT_SECRET, {
        expiresIn: expiresIn,
    })
}

export const createHash = str => {
    return bcrypt.hashSync(str)
}

export const compareHash = (str, hash) => {
    return bcrypt.compareSync(str, hash)
}
