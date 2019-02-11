import nodemailer from 'nodemailer'
import {
    subject as emailVerificationEmailSubject,
    body as emailVerificationEmailBody,
} from './emailContent/emailVerificationEmail'

export const sendEmailVerificationEmail = async toEmail => {
    let account = await nodemailer.createTestAccount()
    let transport = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'user',
            pass: 'pass',
        },
    })

    const mailOptions = {
        from: '"Workout Tracker Test" <jmadelaine91@gmail.com>',
        to: 'nicola.burt@gmail.com', // toEmail when not testing
        subject: emailVerificationEmailSubject,
        html: emailVerificationEmailBody,
    }

    return await transport.sendMail(mailOptions)
}
