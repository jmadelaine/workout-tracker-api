import crypto from 'crypto'

export const createId = () => {
    const bytes = crypto.randomBytes(16)
    bytes[6] = (bytes[6] | 64) & ~176
    bytes[8] = (bytes[8] | 128) & ~64
    const hexStr = bytes.toString('hex')
    const p1 = hexStr.slice(0, 8)
    const p2 = hexStr.slice(8, 12)
    const p3 = hexStr.slice(12, 16)
    const p4 = hexStr.slice(16, 20)
    const p5 = hexStr.slice(20, 32)
    const id = `${p1}-${p2}-${p3}-${p4}-${p5}`
    return id
}

export const cleanString = (str, areHyphensAllowed = false) => {
    let cleanedStr = str.toLowerCase()

    if (areHyphensAllowed) {
        // remove all chars except lower case alphas, hyphens, and spaces
        cleanedStr = cleanedStr.replace(/[^a-z-\s]/g, '')
        // remove spaces from around hyphens
        cleanedStr = cleanedStr.replace(/\s*-\s*/g, '-')
        // truncate multiple hyphens into a single hyphen
        cleanedStr = cleanedStr.replace(/-+/g, '-')
    } else {
        // remove all chars except lower case alphas and spaces
        cleanedStr = cleanedStr.replace(/[^a-z\s]/g, '')
    }

    // truncate multiple spaces into a single space
    cleanedStr = cleanedStr.replace(/\s+/g, ' ')
    // remove hyphens or spaces from start
    cleanedStr = cleanedStr.replace(/^[\s-]+/, '')
    // remove hyphens or spaces from end
    cleanedStr = cleanedStr.replace(/[\s-]+$/, '')
    return cleanedStr
}
