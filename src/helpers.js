import crypto from 'crypto'

export const createId = () => {
    const bytes = crypto.randomBytes(16)
    bytes[6] = (bytes[6] | parseInt('01000000', 2)) & ~parseInt('10110000', 2)
    bytes[8] = (bytes[8] | parseInt('10000000', 2)) & ~parseInt('01000000', 2)
    const s = bytes.toString('hex')
    const id = `${s.slice(0, 8)}-${s.slice(8, 12)}-${s.slice(12, 16)}-${s.slice(
        16,
        20
    )}-${s.slice(20, 32)}`
    return id
}
