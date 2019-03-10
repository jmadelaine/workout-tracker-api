import request from 'request-promise-native'

const signInUrl = 'http://localhost:5100/auth/sign/in'

export const authSignIn = async (email, password) => {
    try {
        return JSON.parse(
            await request.post({
                headers: { 'content-type': 'application/json' },
                url: signInUrl,
                body: JSON.stringify({ email, password }),
            })
        )
    } catch (err) {
        console.log(err)
    }
}
