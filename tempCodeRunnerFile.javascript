const cleanString = str => {
    let cleanedStr = str.toLowerCase()
    // remove all chars except lower case alphas, hyphens, and spaces
    cleanedStr = cleanedStr.replace(/[^a-z-\s]/g, '')
    // remove spaces from around hyphens
    cleanedStr = cleanedStr.replace(/\s*-\s*/g, '-')
    // truncate multiple hyphens into a single hyphen
    cleanedStr = cleanedStr.replace(/-+/g, '-')
    // truncate multiple spaces into a single space
    cleanedStr = cleanedStr.replace(/\s+/g, ' ')
    // remove hyphens or spaces from start
    cleanedStr = cleanedStr.replace(/^[\s-]+/, '')
    // remove hyphens or spaces from end
    cleanedStr = cleanedStr.replace(/[\s-]+$/, '')
    return cleanedStr
}

const strs = [
    'Pull-Up',
    'Pull   -   -   -  - up',
    '---pull up - ',
    ' - - ---       - - - -   -pull up -',
    '--  - - - - - - -  - - pull up',
    '- pullup',
]

for (const str of strs) {
    console.log(cleanString(str))
}
