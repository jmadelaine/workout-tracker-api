import bcrypt from 'bcrypt-nodejs'
import jsonWebToken from 'jsonwebtoken'

export const signUp = async (neo4jDriver, email, username, password) => {
    const session = neo4jDriver.session()
    session.close()
}

export const logIn = async (neo4jDriver, email, password) => {
    const session = neo4jDriver.session()
    session.close()
}
