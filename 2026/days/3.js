const parse = input => {
  let trees = new Set();
  const rows = input.split('\n')
  rows.map((row, y) => row.split('').forEach((tile, x) => { if (tile == '#') trees.add(`${x},${y}`) }))
  return [trees, rows[0].length, rows.length]
}
const part1 = input => {
  const [trees, width, height] = parse(input)
  let sqCount = 0;
  for (let tree of trees) {
    const [x, y] = tree.split(',').map(Number)
    for (let i = 1; i < width - x && i < height - y; i++) {
      if (
        trees.has(`${x+i},${y+i}`) &&
        trees.has(`${x},${y+i}`) &&
        trees.has(`${x+i},${y}`)
      ) sqCount++
    }
  }
  return sqCount
}

module.exports = {part1}
