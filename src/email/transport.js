import nodemailer from 'nodemailer'
import account from './account'

const transport = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false,
    auth: {
        user: account.user,
        pass: account.pass,
    },
})

export default transport
