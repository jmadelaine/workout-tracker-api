import fs from 'fs'
import path from 'path'

export const typeDefs = fs
    .readFileSync(
        process.env.GRAPHQL_SCHEMA || path.join(__dirname, 'schema.graphql')
    )
    .toString('utf-8')

// export const resolvers = {
//     Query: {
//         exercise: (parent, args) => {
//             return exercises.find(e => e.id === args.id)
//         },
//         exercises: () => {
//             return exercises
//         },
//         diaryEntry: (parent, args) => {
//             console.log('here')
//             return diaryEntries.find(d => d.date === args.date)
//         },
//     },
//     Exercise: {
//         diaryEntries: (parent, args) => {
//             const matchingDiaryEntries = diaryEntries.filter(
//                 d => d.date === '2019-01-11'
//             )
//             return matchingDiaryEntries
//         },
//     },
// }
