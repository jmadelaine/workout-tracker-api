export const getOneRecord = async (session, query, args = {}) => {
    const result = await session.run(query, args)
    const records = result.records
    if (!records) {
        return null
    }
    if (records.length < 1) {
        return null
    }

    const record = records[0]
    const keys = record.keys
    const data = {}
    for (const key of keys) {
        data[key] = record.get(key)
    }
    return data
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

    return records.map(record => {
        const keys = record.keys
        const data = {}
        for (const key of keys) {
            const value = record.get(key)
            if (value.hasOwnProperty('low')) {
                // val is number
                data[key] = value.low
            } else {
                data[key] = value
            }
        }
        return data
    })
}

export const runQuery = async (session, query, args = {}) => {
    return await session.run(query, args)
}
