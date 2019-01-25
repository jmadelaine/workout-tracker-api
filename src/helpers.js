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
