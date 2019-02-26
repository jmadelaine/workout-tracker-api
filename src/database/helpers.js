export const getOneRecord = async (session, query, args = {}) => {
    const result = await session.run(query, args)
    const records = result.records
    if (!records) {
        return null
    }
    if (records.length < 1) {
        return null
    }
    return records[0].get(0).properties
}

export const getAllRecords = async (session, query, args = {}) => {
    const result = await session.run(query, args)
    const records = result.records
    if (!records) {
        return null
    }
    if (records.length < 1) {
        return []
    }
    return result.records.map(r => {
        return r.get(0).properties
    })
}

export const runQuery = async (session, query, args = {}) => {
    return await session.run(query, args)
}
