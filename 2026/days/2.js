const roygbv = [...'roygbv']
const roygbv2index = letter => roygbv.findIndex(x => x == letter)
const parse = input => input.split('').map(roygbv2index)
const part1 = input => {
  const waypoints = parse(input)
  let distance = 0
  let i = 0
  waypoints.forEach(
    w => {
      const diff = (w - i + 6) % 6
      distance += (diff || 6)
      i = (i + diff) % 6
    }
  )
  return distance
}
const part2 = input => {
  const availableWaypoints = input.split('').reduce((a, c) => ({ ...a, [c]: (a[c] ?? 0) + 1 }), {})
  let distance = 0
  let i = 0
  for (let _ = 0; _ < input.length; _++) {
    const weights = roygbv.map(l => ({ l, val: ((roygbv2index(l) - i + 6) % 6)||6 })).toSorted((la, lb) => (lb.val - la.val))
    while (weights.length > 0) {
      const w = weights.shift()
      if (availableWaypoints[w.l] > 0) {
        availableWaypoints[w.l]--
        const diff = w.val
        distance += diff
        i = (i + diff) % 6
        break;
      }
    }
  }
  return distance
}

module.exports = {part1,part2}
