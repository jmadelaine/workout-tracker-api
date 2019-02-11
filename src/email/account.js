import nodemailer from 'nodemailer'

const account = async () => {
    return await nodemailer.createTestAccount()
}

export default account
