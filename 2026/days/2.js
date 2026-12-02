const roygbv = [...'roygbv']
const roygbv2index = letter => roygbv.findIndex(x => x == letter)
const part1 = input => {
  const waypoints = input.split('').map(roygbv2index)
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

module.exports = {part1}
