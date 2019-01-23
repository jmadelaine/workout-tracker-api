import { getAllRecords } from '../database/helpers'
import QUERIES from '../database/queries/exercises'

export const exercises = async dbDriver => {
    const s = dbDriver.session()
    const exercises = await getAllRecords(s, QUERIES.GET_EXERCISES, {})
    s.close()
    return exercises
}
