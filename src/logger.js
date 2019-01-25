import bunyan from 'bunyan'
import path from 'path'

export const obfuscateString = str => {
    if (str == null) {
        return null
    }

    if (str.length < 1) {
        return ''
    }

    const obfLength = Math.floor((str.length + 1) / 2)
    return `${str.slice(0, str.length - obfLength)}${'*'.repeat(obfLength)}`
}

export const log = bunyan.createLogger({
    name: 'workoutTracker',
    streams: [
        {
            path: path.join(__dirname, '../appLog.log'),
        },
    ],
})

log.fields = {
    time: null,
    v: null,
    level: null,
    reqId: null,
    msg: null,
    err: null,
}

export const logReq = (reqId, msg) => {
    const logReq = log.child(
        {
            reqId,
        },
        true
    )
    logReq.info(msg)
}
