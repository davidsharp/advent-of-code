const parse = input => input.split('\n')

const part1 = input => Object.entries(parse(input).reduce((a, c, i) => {
    const x = a[c] ?? 0
    return {...a,[c]:x+1}
  }, {})).toSorted((a, b) => a[1] > b[1] ? -1 : 1).slice(0,3).reduce((a,c)=>(a*Number(c[0])),1)
const part2 = input => Object.entries(parse(input).reduce((a, c, i) => {
    const x = a[c] ?? 0
    return {...a,[c]:x+1}
  }, {})).toSorted((a, b) => a[1] > b[1] ? 1 : -1).slice(0,3).reduce((a,c)=>(a*Number(c[0])),1)

module.exports = {part1,part2}
